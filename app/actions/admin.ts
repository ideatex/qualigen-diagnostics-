'use server';

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin-auth";
import {
  APPOINTMENT_STATUSES,
  ENQUIRY_STATUSES,
  appointmentSlotLabel,
  formatClinicDate,
  rescheduleSchema,
  slotToDate,
  TIME_SLOTS,
} from "@/lib/validation";

/* Server actions are public HTTP endpoints: every one verifies the admin session itself. */

const idSchema = z.string().min(1).max(64);

function revalidateAppointments(id?: string) {
  revalidatePath('/admin');
  revalidatePath('/admin/appointments');
  if (id) revalidatePath(`/admin/appointments/${id}`);
}

function revalidateEnquiries() {
  revalidatePath('/admin');
  revalidatePath('/admin/enquiries');
}

/** "[2 Dec 2026, 3:05 pm · admin@…] text": appended to the appointment's staff notes as history. */
function historyLine(adminEmail: string, text: string) {
  return `[${formatClinicDate(new Date(), true)} · ${adminEmail}] ${text}`;
}

function appendNote(existing: string | null, line: string) {
  return existing ? `${existing}\n${line}` : line;
}

export async function updateAppointmentStatus(id: string, status: string) {
  const admin = await requireAdmin();
  const parsedId = idSchema.parse(id);
  const parsed = z.enum(APPOINTMENT_STATUSES).safeParse(status);
  if (!parsed.success) throw new Error("Invalid status");

  const current = await prisma.appointment.findUnique({ where: { id: parsedId }, select: { status: true, adminNotes: true } });
  if (!current) throw new Error("Appointment not found");
  if (current.status === parsed.data) return;

  await prisma.appointment.update({
    where: { id: parsedId },
    data: {
      status: parsed.data,
      updatedAt: new Date(),
      adminNotes: appendNote(current.adminNotes, historyLine(admin.email, `Status ${current.status} → ${parsed.data}`)),
    },
  });
  revalidateAppointments(parsedId);
}

export type AdminActionResult = { success: boolean; message?: string; errors?: Record<string, string[] | undefined> };

export async function rescheduleAppointment(id: string, formData: FormData): Promise<AdminActionResult> {
  const admin = await requireAdmin();
  const parsedId = idSchema.parse(id);
  const parsed = rescheduleSchema.safeParse({ date: formData.get('date') ?? '', time: formData.get('time') ?? '' });
  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors, message: 'Please correct the highlighted fields.' };
  }

  const current = await prisma.appointment.findUnique({ where: { id: parsedId } });
  if (!current) return { success: false, message: 'This appointment no longer exists.' };

  const newDate = slotToDate(parsed.data.date, parsed.data.time);
  if (newDate.getTime() === current.date.getTime() && current.timeSlot === parsed.data.time) {
    return { success: false, message: 'That is already the scheduled date and time.' };
  }

  const from = `${formatClinicDate(current.date)}, ${appointmentSlotLabel(current) ?? 'no slot'}`;
  const to = `${formatClinicDate(newDate)}, ${TIME_SLOTS.find((s) => s.value === parsed.data.time)!.label}`;
  const reopen = current.status === 'CANCELLED' || current.status === 'COMPLETED';

  await prisma.appointment.update({
    where: { id: parsedId },
    data: {
      date: newDate,
      timeSlot: parsed.data.time,
      // Moving a cancelled or completed visit makes it a live booking again.
      ...(reopen ? { status: 'CONFIRMED' } : {}),
      updatedAt: new Date(),
      adminNotes: appendNote(
        current.adminNotes,
        historyLine(admin.email, `Rescheduled from ${from} to ${to}${reopen ? ` (status ${current.status} → CONFIRMED)` : ''}`)
      ),
    },
  });
  revalidateAppointments(parsedId);
  return { success: true, message: `Moved to ${to}.` };
}

const notesSchema = z.string().trim().max(4000, 'Keep notes under 4000 characters');

export async function addAppointmentNote(id: string, formData: FormData): Promise<AdminActionResult> {
  const admin = await requireAdmin();
  const parsedId = idSchema.parse(id);
  const parsed = notesSchema.safeParse(formData.get('note') ?? '');
  if (!parsed.success) return { success: false, errors: { note: parsed.error.issues.map((i) => i.message) } };
  if (!parsed.data) return { success: false, errors: { note: ['Write a note first'] } };

  const current = await prisma.appointment.findUnique({ where: { id: parsedId }, select: { adminNotes: true } });
  if (!current) return { success: false, message: 'This appointment no longer exists.' };

  await prisma.appointment.update({
    where: { id: parsedId },
    data: { adminNotes: appendNote(current.adminNotes, historyLine(admin.email, parsed.data)), updatedAt: new Date() },
  });
  revalidateAppointments(parsedId);
  return { success: true, message: 'Note added.' };
}

export async function deleteAppointment(id: string) {
  await requireAdmin();
  const parsedId = idSchema.parse(id);
  await prisma.appointment.delete({ where: { id: parsedId } });
  revalidateAppointments();
}

export async function updateEnquiryStatus(id: string, status: string) {
  await requireAdmin();
  const parsedId = idSchema.parse(id);
  const parsed = z.enum(ENQUIRY_STATUSES).safeParse(status);
  if (!parsed.success) throw new Error("Invalid status");

  await prisma.enquiry.update({
    where: { id: parsedId },
    data: { status: parsed.data },
  });
  revalidateEnquiries();
}

export async function deleteEnquiry(id: string) {
  await requireAdmin();
  const parsedId = idSchema.parse(id);
  await prisma.enquiry.delete({ where: { id: parsedId } });
  revalidateEnquiries();
}

const blogPostSchema = z.object({
  title: z.string().trim().min(5, "Title must be at least 5 characters").max(160),
  excerpt: z.string().trim().min(10, "Excerpt must be at least 10 characters").max(400),
  content: z.string().trim().min(50, "Content must be at least 50 characters"),
  coverImage: z
    .string()
    .trim()
    .refine((v) => v.startsWith('/') || /^https:\/\//.test(v), "Use an https:// image URL or a /public path"),
});

export type BlogPostResult = { success: boolean; message?: string; errors?: Record<string, string[] | undefined> };

function slugify(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]+/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '') || 'post';
}

export async function createBlogPost(data: FormData): Promise<BlogPostResult> {
  await requireAdmin();

  const parsed = blogPostSchema.safeParse({
    title: data.get('title') ?? '',
    content: data.get('content') ?? '',
    excerpt: data.get('excerpt') ?? '',
    coverImage: data.get('coverImage') ?? '',
  });

  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors, message: "Please correct the highlighted fields." };
  }

  // Slugs are unique – add a numeric suffix instead of crashing on duplicates.
  const base = slugify(parsed.data.title);
  let slug = base;
  for (let i = 2; await prisma.blogPost.findUnique({ where: { slug } }); i++) {
    slug = `${base}-${i}`;
  }

  try {
    await prisma.blogPost.create({
      data: { ...parsed.data, slug, published: true },
    });
  } catch (error) {
    console.error('createBlogPost failed:', error);
    return { success: false, message: "Could not save the post. Please try again." };
  }

  revalidatePath('/admin');
  revalidatePath('/admin/blog');
  revalidatePath('/blog');
  revalidatePath(`/blog/${slug}`);
  revalidatePath('/sitemap.xml');
  return { success: true };
}

export async function deleteBlogPost(id: string) {
  await requireAdmin();
  const post = await prisma.blogPost.delete({
    where: { id: idSchema.parse(id) },
  });
  revalidatePath('/admin');
  revalidatePath('/admin/blog');
  revalidatePath('/blog');
  revalidatePath(`/blog/${post.slug}`);
}
