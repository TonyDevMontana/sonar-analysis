// CODE SMELL: Inconsistent naming conventions
function CalculateSum(a, b) {
  return a + b;
}

function calculate_difference(a, b) {
  return a - b;
}

// BUG: Division by zero not handled
function divide(a, b) {
  return a / b;
}

// CODE SMELL: Magic numbers
function calculateShippingCost(weight) {
  if (weight < 5) {
    return 10;
  } else if (weight < 20) {
    return 25;
  } else {
    return 50;
  }
}

// CODE SMELL: Empty catch block
function riskyOperation() {
  try {
    // Some risky operation
    throw new Error('Something went wrong');
  } catch (e) {
    // Empty catch - error swallowed
  }
}

// CODE SMELL: Console.log in production code
function debugFunction(data) {
  console.log('Debug data:', data);
  console.log('Processing...');
  console.log('Done');
  return data;
}

module.exports = {
  CalculateSum,
  calculate_difference,
  divide,
  calculateShippingCost,
  riskyOperation,
  debugFunction,
};
