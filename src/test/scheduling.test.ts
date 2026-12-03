import { describe, expect, it } from "vitest";
import {
  DIAGNOSTIC_QUESTIONS,
  FAQ_ITEMS,
  LEVEL_PLANS,
  PLAN_MODALITIES,
  PLANS,
  STUDENT_LEVELS,
  SUBJECTS,
  TEACHER,
  buildGoogleCalendarUrl,
  getNext7Days,
} from "@/data/platform-data";

describe("Aulas da Ana: uma única professora para as três matérias", () => {
  it("shows one teacher named Professora Ana teaching Matemática, Química and Física", () => {
    expect(TEACHER.name).toBe("Professora Ana");
    expect(TEACHER.subjects).toEqual(["Matemática", "Química", "Física"]);
    expect(TEACHER.subjects).toHaveLength(SUBJECTS.length);
  });

  it("covers every student level and gives each one a study plan", () => {
    expect(TEACHER.levels).toEqual(STUDENT_LEVELS);
    STUDENT_LEVELS.forEach((level) => {
      expect(LEVEL_PLANS[level].length).toBeGreaterThan(20);
    });
  });

  it("offers both morning and evening slots for the booking modal", () => {
    expect(TEACHER.timeSlots).toContain("08:00");
    expect(TEACHER.timeSlots).toContain("20:00");
    expect(TEACHER.timeSlots.length).toBeGreaterThanOrEqual(6);
  });

  it("generates the next 7 upcoming days from a base date", () => {
    const days = getNext7Days(new Date(2026, 11, 1));
    expect(days).toHaveLength(7);
    expect(days[0]?.iso).toBe("2026-12-02");
    expect(days[6]?.iso).toBe("2026-12-08");
  });

  it("includes 3 diagnostic questions covering Matemática, Química and Física", () => {
    expect(DIAGNOSTIC_QUESTIONS).toHaveLength(3);
    expect(DIAGNOSTIC_QUESTIONS.map((q) => q.subject)).toEqual([
      "Matemática",
      "Química",
      "Física",
    ]);
  });

  it("offers Online, Presencial and Residencial options on every plan", () => {
    expect(PLAN_MODALITIES.map((m) => m.id)).toEqual(["Online", "Presencial", "Residencial"]);
    expect(PLANS.length).toBeGreaterThanOrEqual(3);
    PLANS.forEach((plan) => {
      expect(plan.prices.Online).toMatch(/^R\$ \d+/);
      expect(plan.prices.Presencial).toMatch(/^R\$ \d+/);
      expect(plan.prices.Residencial).toMatch(/^R\$ \d+/);
    });
  });
});

describe("Aulas da Ana: sem aula experimental gratuita", () => {
  it("has no FAQ question about a free trial lesson", () => {
    expect(FAQ_ITEMS.some((item) => /experimental/i.test(item.question))).toBe(false);
  });

  it("titles the calendar event without the word gratuita", () => {
    const url = buildGoogleCalendarUrl({
      teacherName: TEACHER.name,
      subject: "Matemática",
      dateIso: "2026-12-10",
      timeSlot: "18:30",
      meetingLink: "https://meet.google.com/abc-defg-hij",
    });
    expect(decodeURIComponent(url)).not.toMatch(/gratuita/i);
  });
});
