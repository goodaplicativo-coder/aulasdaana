import { describe, expect, it } from "vitest";
import {
  DIAGNOSTIC_QUESTIONS,
  TEACHERS,
  findTeacherForSlot,
  getNext7Days,
  matchRecommendedTeacher,
} from "@/data/platform-data";

describe("Aulas da Ana scheduling & diagnostic rules", () => {
  it("provides 6 specialist teachers: 2 per subject", () => {
    expect(TEACHERS).toHaveLength(6);
    expect(TEACHERS.filter((t) => t.subject === "Matemática")).toHaveLength(2);
    expect(TEACHERS.filter((t) => t.subject === "Química")).toHaveLength(2);
    expect(TEACHERS.filter((t) => t.subject === "Física")).toHaveLength(2);
  });

  it("generates the next 7 upcoming days from a base date", () => {
    const days = getNext7Days(new Date(2026, 11, 1));
    expect(days).toHaveLength(7);
    expect(days[0]?.iso).toBe("2026-12-02");
    expect(days[6]?.iso).toBe("2026-12-08");
  });

  it("recommends a teacher matching both subject and student level", () => {
    const teacher = matchRecommendedTeacher("Matemática", "Cálculo e Ensino Superior");
    expect(teacher.subject).toBe("Matemática");
    expect(teacher.levels).toContain("Cálculo e Ensino Superior");
  });

  it("assigns an available teacher for the requested subject and slot", () => {
    const teacher = findTeacherForSlot("Física", "17:30");
    expect(teacher.subject).toBe("Física");
    expect(teacher.timeSlots).toContain("17:30");
  });

  it("includes 3 diagnostic questions covering Matemática, Química and Física", () => {
    expect(DIAGNOSTIC_QUESTIONS).toHaveLength(3);
    expect(DIAGNOSTIC_QUESTIONS.map((q) => q.subject)).toEqual([
      "Matemática",
      "Química",
      "Física",
    ]);
  });
});