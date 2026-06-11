import { describe, expect, test } from "vitest";
import { getRoundSettings, getTopicColor, getDifficultyColor } from "../utils/interviewConfig";

describe("interviewConfig", () => {
  test("returns 3 questions and 1 hour for DSA", () => {
    const settings = getRoundSettings("DSA");

    expect(settings.totalQuestions).toBe(3);
    expect(settings.duration).toBe(3600);
  });

  test("returns 5 questions and 30 minutes for non-DSA topics", () => {
    const settings = getRoundSettings("DBMS");

    expect(settings.totalQuestions).toBe(5);
    expect(settings.duration).toBe(1800);
  });

  test("returns fallback topic color for unknown topic", () => {
    const color = getTopicColor("Unknown");

    expect(color.text).toBe("#475569");
  });

  test("returns hard difficulty color", () => {
    const color = getDifficultyColor("hard");

    expect(color.text).toBe("#b91c1c");
  });
});