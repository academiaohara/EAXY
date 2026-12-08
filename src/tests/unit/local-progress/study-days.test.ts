import { describe, expect, it } from "vitest";
import { computeStreak, currentWeek, dayKey } from "@/lib/local-progress/study-days";

const at = (iso: string) => new Date(`${iso}T12:00:00`);

describe("computeStreak", () => {
  it("cuenta días seguidos hasta hoy", () => {
    const days = new Set(["2026-11-13", "2026-11-14", "2026-11-15"]);
    expect(computeStreak(days, at("2026-11-15"))).toBe(3);
  });

  it("si hoy aún no ha estudiado, la racha de ayer sigue viva", () => {
    expect(computeStreak(new Set(["2026-11-14"]), at("2026-11-15"))).toBe(1);
  });

  it("un hueco corta la racha", () => {
    expect(computeStreak(new Set(["2026-11-12", "2026-11-15"]), at("2026-11-15"))).toBe(1);
    expect(computeStreak(new Set(["2026-11-12"]), at("2026-11-15"))).toBe(0);
  });
});

describe("currentWeek", () => {
  it("va de lunes a domingo y marca hoy", () => {
    const week = currentWeek(new Set(["2026-11-10"]), at("2026-11-12"));
    expect(week.map((day) => day.key)).toEqual([
      "2026-11-09", "2026-11-10", "2026-11-11", "2026-11-12", "2026-11-13", "2026-11-14", "2026-11-15",
    ]);
    expect(week[1].studied).toBe(true);
    expect(week[3].isToday).toBe(true);
    expect(week[4].isFuture).toBe(true);
    expect(dayKey(at("2026-01-05"))).toBe("2026-01-05");
  });
});
