import assert from "node:assert/strict";
import { getChapter } from "./chapter.mjs";

// A long gallery and an expanded job must hold their shapes until the next section.
const tops = [80, 1800, 2800, 7800, 9600, 10600, 12600, 13600];
const chapter = (scroll) => getChapter(tops, scroll, 1000, 13680);
assert.equal(chapter(0), 0);
assert.equal(chapter(890), 0.5);
assert.equal(chapter(6800), 2);
assert.equal(chapter(8750), 3);
assert.equal(chapter(13540), 6.5);
assert.equal(chapter(13680), 7);
