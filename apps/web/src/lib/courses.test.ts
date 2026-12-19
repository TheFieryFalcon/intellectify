import { describe, expect, it } from "vitest";
import { courseLabel, defaultCourseId, enrolledIds, questionTotal, suggestedCourses, withCourse, withDefault } from "./courses";

describe("course sign-up (SPEC §2.2)", () => {
  it("puts students from before sign-up in Specialist alone", () => {
    expect(enrolledIds({})).toEqual(["specialist"]);
    expect(enrolledIds({ courses: [] })).toEqual(["specialist"]);
    expect(defaultCourseId(null)).toBe("specialist");
  });

  it("opens the chosen default only while signed up to it", () => {
    expect(defaultCourseId({ courses: ["specialist", "methods"], defaultCourse: "methods" })).toBe("methods");
    expect(defaultCourseId({ courses: ["specialist"], defaultCourse: "methods" })).toBe("specialist");
    expect(defaultCourseId({ courses: ["methods", "specialist"] })).toBe("methods");
  });

  it("signs up once, and moves the default when it's left", () => {
    expect(withCourse({}, "methods", true)).toEqual({ courses: ["specialist", "methods"], defaultCourse: "specialist" });
    expect(withCourse({ courses: ["specialist", "methods"] }, "methods", true)!.courses).toEqual(["specialist", "methods"]);
    expect(withCourse({ courses: ["specialist", "methods"], defaultCourse: "specialist" }, "specialist", false)).toEqual({ courses: ["methods"], defaultCourse: "methods" });
  });

  it("never leaves a student with no course", () => {
    expect(withCourse({ courses: ["methods"] }, "methods", false)).toBeNull();
    expect(withCourse({}, "specialist", false)).toBeNull();
  });

  it("signs up to a course made the default", () => {
    expect(withDefault({ courses: ["specialist"] }, "methods")).toEqual({ courses: ["specialist", "methods"], defaultCourse: "methods" });
    expect(withDefault({ courses: ["specialist", "methods"] }, "methods").courses).toEqual(["specialist", "methods"]);
  });

  it("suggests courses from where the maths mark is from, among the courses on the site", () => {
    const both = ["specialist", "methods"];
    expect(suggestedCourses("y12-specialist", both)).toEqual(["specialist", "methods"]);
    expect(suggestedCourses("y11-methods", both)).toEqual(["methods"]);
    expect(suggestedCourses("y10", both)).toEqual(["specialist"]);
    expect(suggestedCourses("y11-methods", ["specialist"])).toEqual(["specialist"]);
    expect(suggestedCourses(null, [])).toEqual([]);
  });

  it("labels and counts courses", () => {
    const list = [{ id: "specialist", name: "Mathematics Specialist", shortName: "Specialist", questions: { practice: 3, sectionQuiz: 1, unitQuiz: 0, challenge: 2 } }];
    expect(courseLabel("specialist", list)).toBe("Specialist");
    expect(courseLabel("methods", list)).toBe("Methods");
    expect(questionTotal(list[0]!)).toBe(6);
    expect(questionTotal({ id: "methods", name: "Mathematics Methods" })).toBe(0);
  });
});
