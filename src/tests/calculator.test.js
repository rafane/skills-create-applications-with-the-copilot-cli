const assert = require("node:assert/strict");
const { test } = require("node:test");
const { calculate } = require("../calculator.js");

test("adds the example operands", () => {
  assert.equal(calculate("+", 2, 3), 5);
  assert.equal(calculate("add", 2, 3), 5);
});

test("subtracts the example operands", () => {
  assert.equal(calculate("-", 10, 4), 6);
  assert.equal(calculate("subtract", 10, 4), 6);
});

test("multiplies the example operands", () => {
  assert.equal(calculate("*", 45, 2), 90);
  assert.equal(calculate("multiply", 45, 2), 90);
});

test("divides the example operands", () => {
  assert.equal(calculate("/", 20, 5), 4);
  assert.equal(calculate("divide", 20, 5), 4);
});

test("supports negative and fractional operands", () => {
  assert.equal(calculate("+", -2.5, 1.25), -1.25);
  assert.equal(calculate("*", -3, 0.5), -1.5);
});

test("supports zero operands", () => {
  assert.equal(calculate("+", 0, 0), 0);
  assert.equal(calculate("*", 12, 0), 0);
});

test("rejects division by zero, including negative zero", () => {
  assert.throws(() => calculate("/", 1, 0), /Division by zero/);
  assert.throws(() => calculate("/", 1, -0), /Division by zero/);
});

test("rejects unsupported operations", () => {
  assert.throws(() => calculate("%", 5, 2), /Choose add, subtract, multiply, or divide/);
});

test("rejects operands that are not finite numbers", () => {
  for (const invalidOperand of [NaN, Infinity, -Infinity]) {
    assert.throws(
      () => calculate("+", invalidOperand, 1),
      /Both operands must be valid finite numbers/,
    );
    assert.throws(
      () => calculate("+", 1, invalidOperand),
      /Both operands must be valid finite numbers/,
    );
  }
});
