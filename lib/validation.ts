import { z } from 'zod';
import { SERVICES } from '@/lib/data';

/** Clinic timezone – all appointment dates are interpreted in IST. */
export const CLINIC_TZ = 'Asia/Kolkata';

/** Indian phone numbers: 10 digits, optionally prefixed with +91 / 91 / 0. Spaces and dashes allowed. */
const phoneSchema = z
  .string()
  .trim()
  .min(1, 'Phone number is required')
  .transform((v) => v.replace(/[\s()-]/g, ''))
  .refine((v) => /^(\+?91|0)?\d{10}$/.test(v), {
    message: 'Enter a valid 10-digit phone number',
  });

export const TIME_SLOTS = [
  { value: 'morning', label: 'Morning (7 AM – 12 PM)', startHour: 7, endHour: 12 },
  { value: 'afternoon', label: 'Afternoon (12 PM – 5 PM)', startHour: 12, endHour: 17 },
  { value: 'evening', label: 'Evening (5 PM – 9 PM)', startHour: 17, endHour: 21 },
] as const;
export type TimeSlot = (typeof TIME_SLOTS)[number]['value'];
const SLOT_VALUES = ['morning', 'afternoon', 'evening'] as const;

export const APPOINTMENT_STATUSES = ['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'] as const;
export const ENQUIRY_STATUSES = ['NEW', 'CONTACTED', 'CLOSED'] as const;
export const ENQUIRY_TYPES = [
  { value: 'CONTACT', label: 'Contact message' },
  { value: 'REPORT_REQUEST', label: 'Report request' },
  { value: 'NEWSLETTER', label: 'Newsletter' },
] as const;

/** Last 10 digits of a phone number, for matching "+91 98…", "098…" and "98…" as the same number. */
export function phoneKey(phone: string) {
  return phone.replace(/\D/g, '').slice(-10);
}

/** Current hour in IST (0–23). */
export function clinicHourNow(now = new Date()) {
  return Number(new Intl.DateTimeFormat('en-GB', { timeZone: CLINIC_TZ, hour: '2-digit', hourCycle: 'h23' }).format(now));
}

/** A slot can still be booked for today only until it ends. */
export function isSlotAvailable(date: string, slot: TimeSlot, now = new Date()) {
  if (date !== todayInClinicTz(now)) return true;
  const end = TIME_SLOTS.find((s) => s.value === slot)!.endHour;
  return clinicHourNow(now) < end;
}

export const EXTRA_SERVICE_OPTIONS = [
  { value: 'consultation', label: 'General Consultation' },
  { value: 'home-collection', label: 'Home Sample Collection' },
  { value: 'other', label: 'Other / Not sure' },
] as const;

const SERVICE_VALUES = [...SERVICES.map((s) => s.slug), ...EXTRA_SERVICE_OPTIONS.map((o) => o.value)];

export function serviceLabel(value: string) {
  return (
    SERVICES.find((s) => s.slug === value)?.title ??
    EXTRA_SERVICE_OPTIONS.find((o) => o.value === value)?.label ??
    value
  );
}

/** Today's date in IST as YYYY-MM-DD (used for the date picker's min and server validation). */
export function todayInClinicTz(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: CLINIC_TZ }).format(now);
}

/** Staff can reschedule up to a year ahead. */
export function maxRescheduleDate(now = new Date()) {
  return todayInClinicTz(new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000));
}

export function maxBookingDate(now = new Date()) {
  const d = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);
  return todayInClinicTz(d);
}

export const appointmentSchema = z
  .object({
    name: z.string().trim().min(2, 'Please enter your full name').max(100, 'Name is too long'),
    phone: phoneSchema,
    email: z.string().trim().toLowerCase().email('Enter a valid email address').max(200),
    service: z
      .string()
      .min(1, 'Please select a service')
      .refine((v) => SERVICE_VALUES.includes(v), 'Please select a service from the list'),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Please choose a preferred date'),
    time: z.enum(SLOT_VALUES, { message: 'Please choose a preferred time' }),
    notes: z.string().trim().max(1000, 'Please keep notes under 1000 characters').optional(),
    website: z.string().optional(), // honeypot – must stay empty
  })
  .refine((d) => d.date >= todayInClinicTz(), {
    path: ['date'],
    message: 'Please choose today or a future date',
  })
  .refine((d) => d.date <= maxBookingDate(), {
    path: ['date'],
    message: 'Bookings can be made up to 90 days ahead',
  })
  .refine((d) => !d.time || isSlotAvailable(d.date, d.time), {
    path: ['time'],
    message: 'This time slot has already ended today. Please choose a later slot or another day.',
  });

/** Staff rescheduling an appointment: any valid date from today up to a year ahead. */
export const rescheduleSchema = z
  .object({
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Choose a date'),
    time: z.enum(SLOT_VALUES, { message: 'Choose a time slot' }),
  })
  .refine((d) => d.date >= todayInClinicTz(), { path: ['date'], message: 'Choose today or a future date' })
  .refine((d) => d.date <= maxRescheduleDate(), { path: ['date'], message: 'Choose a date within a year' })
  .refine((d) => isSlotAvailable(d.date, d.time), { path: ['time'], message: 'That slot has already ended today' });

export type AppointmentInput = z.input<typeof appointmentSchema>;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(100, 'Name is too long'),
  email: z.string().trim().toLowerCase().email('Enter a valid email address').max(200),
  phone: phoneSchema,
  message: z
    .string()
    .trim()
    .min(10, 'Please write at least 10 characters')
    .max(2000, 'Please keep your message under 2000 characters'),
});

export const reportRequestSchema = z.object({
  name: z.string().trim().min(2, 'Please enter the patient name').max(100),
  phone: phoneSchema,
  email: z.string().trim().toLowerCase().email('Enter a valid email address').max(200),
  labId: z.string().trim().min(3, 'Please enter your Lab ID / bill number').max(40),
  delivery: z.enum(['whatsapp', 'email'], { message: 'Choose how you want to receive it' }),
});

export const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email('Enter a valid email address').max(200),
});

/**
 * Appointment slots are stored as the slot's start time in IST inside the
 * existing `date` column (the schema has no separate time column).
 */
export function slotToDate(date: string, slot: TimeSlot) {
  const hour = TIME_SLOTS.find((s) => s.value === slot)!.startHour;
  return new Date(`${date}T${String(hour).padStart(2, '0')}:00:00+05:30`);
}

/** Label for an appointment's slot: the stored `timeSlot`, or derived from the start hour for older rows. */
export function appointmentSlotLabel(apt: { timeSlot?: string | null; date: Date }) {
  return TIME_SLOTS.find((s) => s.value === apt.timeSlot)?.label ?? slotLabelFromDate(apt.date);
}

/** YYYY-MM-DD of a stored appointment date, in IST. */
export function clinicDateString(date: Date) {
  return todayInClinicTz(date);
}

export function slotLabelFromDate(date: Date) {
  const hour = Number(
    new Intl.DateTimeFormat('en-GB', { timeZone: CLINIC_TZ, hour: '2-digit', hourCycle: 'h23' }).format(date)
  );
  return TIME_SLOTS.find((s) => s.startHour === hour)?.label ?? null;
}

export function formatClinicDate(date: Date, withTime = false) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: CLINIC_TZ,
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...(withTime ? { hour: 'numeric', minute: '2-digit' } : {}),
  }).format(date);
}
