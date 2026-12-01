const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const { test } = require("node:test");
const { calculate, modulo, power, squareRoot } = require("../calculator.js");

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

test("calculates modulo and rejects a zero divisor", () => {
  assert.equal(modulo(5, 2), 1);
  assert.equal(calculate("%", 5, 2), 1);
  assert.equal(calculate("modulo", 5, 2), 1);
  assert.throws(() => modulo(5, 0), /Modulo by zero/);
  assert.throws(() => calculate("%", 5, 0), /Modulo by zero/);
});

test("raises a base to an exponent", () => {
  assert.equal(power(2, 3), 8);
  assert.equal(calculate("^", 2, 3), 8);
  assert.equal(calculate("power", 2, 3), 8);
  assert.equal(power(2, -1), 0.5);
});

test("calculates square roots and rejects negative numbers", () => {
  assert.equal(squareRoot(16), 4);
  assert.equal(calculate("sqrt", 16), 4);
  assert.equal(calculate("squareRoot", 16), 4);
  assert.throws(() => squareRoot(-1), /negative number/);
  assert.throws(() => calculate("sqrt", -1), /negative number/);
});

test("supports the new operations through the CLI", () => {
  const calculatorPath = require.resolve("../calculator.js");
  for (const { operation, operands, expected } of [
    { operation: "%", operands: ["5", "2"], expected: "1" },
    { operation: "^", operands: ["2", "3"], expected: "8" },
    { operation: "sqrt", operands: ["16"], expected: "4" },
  ]) {
    const result = spawnSync(
      process.execPath,
      [calculatorPath, operation, ...operands],
      { encoding: "utf8" },
    );
    assert.equal(result.status, 0);
    assert.equal(result.stdout, `${expected}\n`);
  }

  const negativeSquareRoot = spawnSync(
    process.execPath,
    [calculatorPath, "sqrt", "-1"],
    { encoding: "utf8" },
  );
  assert.equal(negativeSquareRoot.status, 1);
  assert.match(negativeSquareRoot.stderr, /negative number/);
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
  assert.throws(() => calculate("unknown", 5, 2), /Choose add, subtract, multiply, divide/);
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
