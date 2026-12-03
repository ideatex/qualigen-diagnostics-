'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import {
  appointmentSchema,
  enquirySchema,
  newsletterSchema,
  phoneKey,
  reportRequestSchema,
  serviceLabel,
  slotToDate,
  TIME_SLOTS,
  type AppointmentInput,
} from '@/lib/validation';

type FieldErrors = Record<string, string[] | undefined>;

export type FormState = {
  success?: boolean;
  message?: string;
  errors?: FieldErrors;
  /** The same request was already received; nothing new was stored. */
  duplicate?: boolean;
  /** Echo of submitted values so forms can repopulate after a failed submission. */
  values?: Record<string, string>;
};

/** Kept for backwards compatibility with existing imports. */
export type EnquiryState = FormState;

const GENERIC_ERROR = 'Something went wrong on our side. Please try again, or call us directly.';

/** Identical submissions within this window are treated as the same submission (double clicks, retries, refreshes). */
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;
const recent = () => new Date(Date.now() - DUPLICATE_WINDOW_MS);

function valuesOf(formData: FormData, keys: string[]) {
  return Object.fromEntries(keys.map((k) => [k, String(formData.get(k) ?? '')]));
}

function isBot(formData: FormData) {
  // Hidden honeypot field: real users never fill it in.
  return Boolean(formData.get('website'));
}

export async function submitEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  if (isBot(formData)) return { success: true, message: 'Thank you! Your enquiry has been received.' };

  const parsed = enquirySchema.safeParse({
    name: formData.get('name') ?? '',
    email: formData.get('email') ?? '',
    phone: formData.get('phone') ?? '',
    message: formData.get('message') ?? '',
  });

  if (!parsed.success) {
    return {
      success: false,
      errors: parsed.error.flatten().fieldErrors,
      message: 'Please correct the highlighted fields.',
      values: valuesOf(formData, ['name', 'email', 'phone', 'message']),
    };
  }

  try {
    // A resubmission of the same message is acknowledged without storing it twice.
    const duplicate = await prisma.enquiry.findFirst({
      where: { type: 'CONTACT', email: parsed.data.email, message: parsed.data.message, createdAt: { gte: recent() } },
      select: { id: true },
    });
    if (!duplicate) {
      await prisma.enquiry.create({ data: { ...parsed.data, type: 'CONTACT' } });
      revalidatePath('/admin');
      revalidatePath('/admin/enquiries');
    }
    return { success: true, message: 'Thank you! Your enquiry has been received.' };
  } catch (error) {
    console.error('submitEnquiry failed:', error);
    return { success: false, message: GENERIC_ERROR, values: valuesOf(formData, ['name', 'email', 'phone', 'message']) };
  }
}

export async function submitAppointment(data: AppointmentInput): Promise<FormState> {
  if (data.website) return { success: true };

  const parsed = appointmentSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors, message: 'Please correct the highlighted fields.' };
  }

  const { name, phone, email, service, date, time, notes } = parsed.data;
  const start = slotToDate(date, time);

  try {
    // Same phone + service + date + slot that is still open is a duplicate booking.
    const existing = await prisma.appointment.findFirst({
      where: {
        phone: { endsWith: phoneKey(phone) },
        service,
        date: start,
        status: { in: ['PENDING', 'CONFIRMED'] },
      },
      select: { id: true },
    });
    if (existing) {
      const slot = TIME_SLOTS.find((s) => s.value === time)?.label;
      return {
        success: false,
        duplicate: true,
        message: `We already have a ${serviceLabel(service)} request for this number on ${date}, ${slot}. Our team will call you to confirm, so there is no need to book again.`,
      };
    }

    await prisma.appointment.create({
      data: {
        name,
        phone,
        email,
        service,
        // `date` holds the slot's start time in IST; `timeSlot` names the slot explicitly.
        date: start,
        timeSlot: time,
        notes: notes || null,
        status: 'PENDING',
      },
    });

    revalidatePath('/admin');
    revalidatePath('/admin/appointments');
    return { success: true };
  } catch (error) {
    console.error('submitAppointment failed:', error);
    return { success: false, message: GENERIC_ERROR };
  }
}

const REPORT_KEYS = ['name', 'phone', 'email', 'labId', 'delivery'];

export async function submitReportRequest(_prev: FormState, formData: FormData): Promise<FormState> {
  if (isBot(formData)) return { success: true };

  const parsed = reportRequestSchema.safeParse({
    name: formData.get('name') ?? '',
    phone: formData.get('phone') ?? '',
    email: formData.get('email') ?? '',
    labId: formData.get('labId') ?? '',
    delivery: formData.get('delivery') ?? '',
  });

  if (!parsed.success) {
    return {
      success: false,
      errors: parsed.error.flatten().fieldErrors,
      message: 'Please correct the highlighted fields.',
      values: valuesOf(formData, REPORT_KEYS),
    };
  }

  const { name, phone, email, labId, delivery } = parsed.data;

  const message = `[Report request] Lab ID / Bill No: ${labId}. Send via ${delivery === 'whatsapp' ? 'WhatsApp' : 'email'}.`;
  try {
    const duplicate = await prisma.enquiry.findFirst({
      where: { type: 'REPORT_REQUEST', phone, message, createdAt: { gte: recent() } },
      select: { id: true },
    });
    if (!duplicate) {
      await prisma.enquiry.create({ data: { type: 'REPORT_REQUEST', name, phone, email, message } });
      revalidatePath('/admin');
      revalidatePath('/admin/enquiries');
    }
    return { success: true };
  } catch (error) {
    console.error('submitReportRequest failed:', error);
    return { success: false, message: GENERIC_ERROR, values: valuesOf(formData, REPORT_KEYS) };
  }
}

export async function subscribeNewsletter(_prev: FormState, formData: FormData): Promise<FormState> {
  if (isBot(formData)) return { success: true };

  const parsed = newsletterSchema.safeParse({ email: formData.get('email') ?? '' });
  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors, values: valuesOf(formData, ['email']) };
  }

  try {
    const already = await prisma.enquiry.findFirst({
      where: { type: 'NEWSLETTER', email: parsed.data.email },
      select: { id: true },
    });
    if (already) {
      return { success: true, message: 'You are already subscribed. Thank you!' };
    }
    await prisma.enquiry.create({
      data: {
        type: 'NEWSLETTER',
        name: 'Newsletter subscriber',
        email: parsed.data.email,
        phone: '-',
        message: '[Newsletter] Please add this email to the health tips newsletter.',
      },
    });
    revalidatePath('/admin');
    revalidatePath('/admin/enquiries');
    return { success: true, message: 'Thanks for subscribing! We will email you our next health update.' };
  } catch (error) {
    console.error('subscribeNewsletter failed:', error);
    return { success: false, message: GENERIC_ERROR, values: valuesOf(formData, ['email']) };
  }
}
