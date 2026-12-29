import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { localizeProject } from "./project-copy.js";

const { Projects } = JSON.parse(readFileSync(new URL("../json/data.json", import.meta.url), "utf8"));
for (const project of Projects) {
  test(project.slug + " has complete English copy and preserves the Chinese original", () => {
    const original = structuredClone(project);
    const { title, desc, ...other } = localizeProject(project, "en");
    assert.ok(title);
    assert.equal(desc.length, original.desc.length);
    assert.ok(desc.every(p => p.trim()));
    assert.doesNotMatch([title, ...desc].join(" "), /\p{Script=Han}/u);
    assert.ok(desc[0].length <= 125);
    assert.deepEqual({ ...other, title: original.title, desc: original.desc }, original);
    assert.deepEqual(localizeProject(project, "zh"), original);
  });
}
