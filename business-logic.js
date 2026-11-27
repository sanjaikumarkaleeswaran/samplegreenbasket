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

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    calculateProductAmount,
    calculateCartTotal,
    calculateDiscount,
    calculateFinalPayable
  };
}