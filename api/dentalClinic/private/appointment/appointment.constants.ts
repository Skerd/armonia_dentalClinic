/**
 * pending   — booked online, waiting for the clinic to confirm (only when the clinic asks for that)
 * confirmed — booked
 * arrived   — the patient is in the waiting room (D203)
 * completed / cancelled / no_show — closed
 * A reschedule is a timeline event, not a status.
 */
export const APPOINTMENT_STATUSES = ["pending", "confirmed", "arrived", "completed", "cancelled", "no_show"] as const;
export type AppointmentStatus = (typeof APPOINTMENT_STATUSES)[number];

/** The list's "When" quick filter: still to come (or under way), on the company's today, or over. */
/** `toClose`: over but still open, waiting for staff to mark it completed or no-show (DS-19). */
export const APPOINTMENT_WHEN = ["upcoming", "today", "past", "toClose"] as const;
export type AppointmentWhen = (typeof APPOINTMENT_WHEN)[number];

/** Statuses whose window keeps the dentist busy. */
export const APPOINTMENT_BLOCKING_STATUSES: readonly AppointmentStatus[] = ["pending", "confirmed", "arrived"];

/** How long before the start the front desk may mark a patient as arrived (D203). */
export const APPOINTMENT_ARRIVAL_WINDOW_MINUTES = 120;

export const APPOINTMENT_SOURCES = ["online", "staff"] as const;
export const APPOINTMENT_CANCELLED_BY = ["patient", "staff"] as const;

/** `confirmation_reminded`: staff were reminded that an online request still waits for their confirmation. */
export const APPOINTMENT_TIMELINE_EVENTS = ["created", "confirmed", "rescheduled", "cancelled", "completed", "no_show", "anonymized", "confirmation_reminded", "arrived"] as const;
export type AppointmentTimelineEvent = (typeof APPOINTMENT_TIMELINE_EVENTS)[number];

/** `purpose` of the guest "manage your appointment" link. */
export const APPOINTMENT_LINK_PURPOSE = "appointment";
/** The emailed link a patient fills their medical history in with (TD-B295); one use, then it stops working. */
export const PATIENT_HISTORY_LINK_PURPOSE = "patientHistory";

export const APPOINTMENT_PATIENT_NAME_MAX = 64;
export const APPOINTMENT_PATIENT_PHONE_MAX = 32;
/** Kept short: the note is for practical remarks, not medical history. */
export const APPOINTMENT_NOTE_MAX = 500;
export const APPOINTMENT_REASON_MAX = 500;
export const APPOINTMENT_IDEMPOTENCY_KEY = {min: 8, max: 64} as const;
/** How many days one availability request may cover. */
export const CLINIC_SLOTS_DAYS = {min: 1, max: 14} as const;
