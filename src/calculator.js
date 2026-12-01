#!/usr/bin/env node

function validateFiniteNumbers(values) {
  if (values.some((value) => !Number.isFinite(value))) {
    throw new Error(
      values.length === 1
        ? "The operand must be a valid finite number."
        : "Both operands must be valid finite numbers.",
    );
  }
}

function modulo(a, b) {
  validateFiniteNumbers([a, b]);
  if (b === 0) {
    throw new Error("Modulo by zero is not allowed.");
  }
  return a % b;
}

function power(base, exponent) {
  validateFiniteNumbers([base, exponent]);
  return base ** exponent;
}

function squareRoot(n) {
  validateFiniteNumbers([n]);
  if (n < 0) {
    throw new Error("Square root of a negative number is not allowed.");
  }
  return Math.sqrt(n);
}

const operations = {
  "+": (left, right) => left + right,
  "-": (left, right) => left - right,
  "*": (left, right) => left * right,
  "/": (left, right) => left / right,
  "%": modulo,
  "^": power,
};

const operationNames = {
  add: "+",
  subtract: "-",
  multiply: "*",
  divide: "/",
  modulo: "%",
  power: "^",
  sqrt: "sqrt",
  squareRoot: "sqrt",
};

function calculate(operation, left, right) {
  const operator = operationNames[operation] || operation;
  if (operator === "sqrt") {
    return squareRoot(left);
  }

  const calculateOperation = operations[operator];

  if (!calculateOperation) {
    throw new Error(
      "Choose add, subtract, multiply, divide, modulo, power, or squareRoot (or use +, -, *, /, %, ^).",
    );
  }
  validateFiniteNumbers([left, right]);
  if ((operator === "/" || operator === "%") && right === 0) {
    const message = operator === "/" ? "Division by zero is not allowed." : "Modulo by zero is not allowed.";
    throw new Error(message);
  }

  return calculateOperation(left, right);
}

function main(args) {
  const [operation, ...inputs] = args;
  const operator = operationNames[operation] || operation;
  const isSquareRoot = operator === "sqrt";
  if (args.length !== (isSquareRoot ? 2 : 3)) {
    console.error("Usage: node src/calculator.js <operation> <number> [number]");
    console.error("Operations: add, subtract, multiply, divide, modulo, power, squareRoot.");
    return 1;
  }

  const [leftInput, rightInput] = inputs;
  if (leftInput.trim() === "" || (!isSquareRoot && rightInput.trim() === "")) {
    console.error(
      isSquareRoot
        ? "Error: the operand must be a valid finite number."
        : "Error: both operands must be valid finite numbers.",
    );
    return 1;
  }

  const left = Number(leftInput);
  const right = isSquareRoot ? undefined : Number(rightInput);

  try {
    console.log(calculate(operation, left, right));
    return 0;
  } catch (error) {
    console.error(`Error: ${error.message}`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { calculate, modulo, power, squareRoot };
