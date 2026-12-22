import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { debounce } from "../src/debounce.js";
import { groupBy } from "../src/groupBy.js";
import { memoize } from "../src/memoize.js";
import { throttle } from "../src/throttle.js";

describe("memoize", () => {
  it("reuses cached value for the same input", () => {
    let calls = 0;
    const add = memoize((a, b) => {
      calls += 1;
      return a + b;
    });

    assert.equal(add(2, 3), 5);
    assert.equal(add(2, 3), 5);
    assert.equal(add(4, 1), 5);
    assert.equal(calls, 2);
  });
});

describe("groupBy", () => {
  it("groups items by the returned key", () => {
    const items = [
      { name: "a", type: "num" },
      { name: "b", type: "str" },
      { name: "c", type: "num" },
    ];
    assert.deepEqual(groupBy(items, (x) => x.type), {
      num: [
        { name: "a", type: "num" },
        { name: "c", type: "num" },
      ],
      str: [{ name: "b", type: "str" }],
    });
  });
});

describe("debounce", () => {
  it("only runs once with the latest arguments", async () => {
    const seen = [];
    const fn = debounce((val) => seen.push(val), 25);
    fn(1);
    fn(2);
    fn(3);
    await new Promise((r) => setTimeout(r, 60));
    assert.deepEqual(seen, [3]);
  });
});

describe("throttle", () => {
  it("ignores repeated calls inside the wait window", () => {
    const seen = [];
    const fn = throttle((val) => seen.push(val), 1000);
    fn("first");
    fn("second");
    assert.deepEqual(seen, ["first"]);
  });
});
