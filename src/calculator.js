#!/usr/bin/env node

// Supported operations: addition (+), subtraction (-), multiplication (*), and division (/).
const operations = {
  "+": (left, right) => left + right,
  "-": (left, right) => left - right,
  "*": (left, right) => left * right,
  "/": (left, right) => left / right,
};

const operationNames = {
  add: "+",
  subtract: "-",
  multiply: "*",
  divide: "/",
};

function calculate(operation, left, right) {
  const operator = operationNames[operation] || operation;
  const calculateOperation = operations[operator];

  if (!calculateOperation) {
    throw new Error("Choose add, subtract, multiply, or divide (or use +, -, *, /).");
  }
  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new Error("Both operands must be valid finite numbers.");
  }
  if (operator === "/" && right === 0) {
    throw new Error("Division by zero is not allowed.");
  }

  return calculateOperation(left, right);
}

function main(args) {
  if (args.length !== 3) {
    console.error("Usage: node src/calculator.js <operation> <number1> <number2>");
    console.error("Operations: add, subtract, multiply, divide (or +, -, *, /).");
    return 1;
  }

  const [operation, leftInput, rightInput] = args;
  if (leftInput.trim() === "" || rightInput.trim() === "") {
    console.error("Error: both operands must be valid finite numbers.");
    return 1;
  }

  const left = Number(leftInput);
  const right = Number(rightInput);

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

module.exports = { calculate };
