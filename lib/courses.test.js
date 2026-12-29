import test from "node:test";
import assert from "node:assert/strict";
import { courseTerms, getCourseCount } from "./courses.js";

test("course archive contains all five terms and 23 courses", () => {
  assert.equal(courseTerms.length, 5);
  assert.equal(getCourseCount(), 23);
});

test("each course has the fields needed by the expandable course row", () => {
  for (const term of courseTerms) {
    for (const course of term.courses) {
      assert.ok(course.code);
      assert.ok(course.title);
      assert.equal(typeof course.institution, "string");
      assert.equal(typeof course.instructor, "string");
      assert.equal(typeof course.description, "string");
      assert.equal(typeof course.notesUrl, "string");
    }
  }
});

test("spring 2027 lists instructors and descriptions without notes", () => {
  const term = courseTerms.find(t => t.id === "2026-27-term-2");
  assert.deepEqual(term.courses.map(c => c.code), ["GEA2000", "CSC3060", "CSC3170", "CSC4001"]);
  for (const c of term.courses) {
    assert.ok(c.instructor && c.description);
    assert.equal(c.notesUrl, "");
  }
});
