const test = require("node:test");
const assert = require("node:assert/strict");
const {
  calculateProductAmount,
  calculateCartTotal
} = require("../business-logic.js");

test("TC-01: Product price Rs. 120 x quantity 2 should equal Rs. 240", () => {
  const actual = calculateProductAmount(120, 2);
  assert.equal(actual, 240);
});

test("TC-02: Cart amounts Rs. 240, 60, 120 should sum to Rs. 420", () => {
  const actual = calculateCartTotal([240, 60, 120]);
  assert.equal(actual, 420);
});

test("TC-03: Empty cart should return Rs. 0", () => {
  const actual = calculateCartTotal([]);
  assert.equal(actual, 0);
});
