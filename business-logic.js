// SPRINT 2: Calculate single product amount (validating positive whole number)
function calculateProductAmount(price, quantity) {
  if (!Number.isInteger(quantity) || quantity <= 0 || price < 0) {
    throw new Error("Quantity must be a positive whole number.");
  }
  return price * quantity;
}

// SPRINT 2: Calculate total of all product amounts in cart
function calculateCartTotal(amounts) {
  if (!Array.isArray(amounts) || amounts.length === 0) {
    return 0;
  }
  return amounts.reduce((sum, amount) => sum + amount, 0);
}

// SPRINT 3: Calculate discount and final payable (10% off for Rs. 500 or more)
// NOTE FOR SPRINT 3 RUN #4 (INTENTIONAL FAILURE): Change 0.10 to 0.20 here!
function calculateDiscount(subtotal) {
  if (subtotal >= 500) {
    return subtotal * 0.10; // <-- Change to 0.20 to simulate defect, then back to 0.10
  }
  return 0;
}

function calculateFinalPayable(subtotal) {
  const discount = calculateDiscount(subtotal);
  return subtotal - discount;
}

// Export for Node.js tests while keeping functions global in the browser
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    calculateProductAmount,
    calculateCartTotal,
    calculateDiscount,
    calculateFinalPayable
  };
}