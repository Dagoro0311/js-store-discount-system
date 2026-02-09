// 1. Setup Variables
let customer_type = "member";
let purchase_amount = 1200;
let discount = 0;

// 2. Apply Discount Rules
if (customer_type === "member" && purchase_amount >= 1000) {
  discount = 0.20;
} else if (customer_type === "member" && purchase_amount <= 0) {
  console.log("Invalid Number! Converting it into 0")
  discount = 0;
  purchase_amount = 0;
} else if (customer_type === "member" && purchase_amount >= 500) {
  discount = 0.10;
} else if (customer_type === "member" && purchase_amount < 500) {
  discount = 0.05;
} else if (customer_type === "non-member" && purchase_amount <= 0) {
  console.log("Invalid Number! Converting it into 0")
  discount = 0;
  purchase_amount = 0;
} else if (customer_type === "non-member" && purchase_amount >= 1000) {
  discount = 0.10;
} else if (customer_type === "non-member" && purchase_amount >= 500) {
  discount = 0.05;
} else {
  discount = 0;
}

// 3. Calculate Final Price
let final_price = purchase_amount - (purchase_amount * discount);

// 4. Display Results
console.log("Customer Type:", customer_type);
console.log("Purchase Amount: $" + purchase_amount);
console.log("Discount Applied:", discount * 100 + "%");
console.log("Final Price: $" + final_price);