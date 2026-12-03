import type { Subject } from "@/data/platform-data";

export interface BookedClass {
  id: string;
  teacherId: string;
  teacherName: string;
  subject: Subject;
  dateIso: string;
  dateLabel: string;
  timeSlot: string;
  audience: string;
  topic: string;
  studentName: string;
  email: string;
  whatsapp: string;
  meetingLink: string;
  planName?: string;
  createdAt: string;
}

export interface GuidanceRequest {
  id: string;
  name: string;
  subject: Subject;
  whatsapp: string;
  createdAt: string;
}

const BOOKINGS_KEY = "aulas-da-ana:bookings:v1";
const GUIDANCE_KEY = "aulas-da-ana:guidance:v1";

export function loadBookings(): BookedClass[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(BOOKINGS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as BookedClass[]) : [];
  } catch {
    return [];
  }
}

export function saveBooking(booking: BookedClass): BookedClass[] {
  const next = [booking, ...loadBookings()];
  if (typeof window !== "undefined") {
    window.localStorage.setItem(BOOKINGS_KEY, JSON.stringify(next));
  }
  return next;
}

export function removeBooking(id: string): BookedClass[] {
  const next = loadBookings().filter((b) => b.id !== id);
  if (typeof window !== "undefined") {
    window.localStorage.setItem(BOOKINGS_KEY, JSON.stringify(next));
  }
  return next;
}

export function saveGuidanceRequest(req: GuidanceRequest): void {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(GUIDANCE_KEY);
    const prev = raw ? (JSON.parse(raw) as GuidanceRequest[]) : [];
    window.localStorage.setItem(GUIDANCE_KEY, JSON.stringify([req, ...prev]));
  } catch {
    window.localStorage.setItem(GUIDANCE_KEY, JSON.stringify([req]));
  }
}