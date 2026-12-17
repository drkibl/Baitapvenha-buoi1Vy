var isCanadian = true;
var isCanadian = true;

function taxRate() {
  if (isCanadian) {
    return 0.05;
  } else {
    return 0;
  }
}

function calculateTax(amount) {
  return amount * taxRate();
}

function calculateTotal(price, quantity) {
  var subtotal = price * quantity;
  return subtotal + calculateTax(subtotal);
}

function calculateTax(amount) {
  function taxRate() {
    if (isCanadian) {
      return 0.05;
    } else {
      return 0;
    }
  }
  return amount * taxRate();
}

// Bước 4: Function expression có tên
var tax = function taxRate() {
  return isCanadian ? 0.05 : 0;
};

// Bước 5: Anonymous function (hàm ẩn danh)
var tax = function () {
  return isCanadian ? 0.05 : 0;
};

function calculateTax(amount, taxFn) {
  return amount * taxFn();
}

function calculateTotal(price, quantity) {
  var subtotal = price * quantity;
  var taxAmount = calculateTax(subtotal, function () {
    return isCanadian ? 0.05 : 0;
  });
  return subtotal + taxAmount;
}