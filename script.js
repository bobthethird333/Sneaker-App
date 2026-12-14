//Step 1: Create variables to store information
let shoePrice = 154;
let shoesSold = 2;
let revenue = shoePrice * shoesSold;
let cartCount = 1;

//Step 2: Find the HTML elements we want to update.
let quantityText = document.getElementById("quantity");
let summaryQuantity = document.getElementById("summaryQuantity");
let revenueText = document.getElementById("revenue");
let priceText = document.getElementById("displayPrice");
let summaryPrice = document.getElementById("summaryPrice");
let cartText = document.getElementById("cartCount");
let message = document.getElementById("message");

//Step 3: Show the current value on the screen
function updateScreen() {
    revenue = shoePrice * shoesSold;
    quantityText.textContent = shoesSold;
    summaryQuantity.textContent = shoesSold;
    revenueText.textContent = "$" + revenue;
    priceText.textContent = "$" + shoePrice;
    summaryPrice.textContent = "$" + shoePrice
    cartText.textContent = cartCount;
}

//Step 4: Update the quantity when buttons are clicked
function plusButton() {
    shoesSold = shoesSold += 1;
    updateScreen();
}

function decreaeQuantity() {
    if (shoesSold > 1) {
        shoesSold -= 1;
        updateScreen
    }
}

//Step 5: Add the selected sneakers to the cart
function addCart() {
    cartCount = cartCount + shoesSold;
    message.textContent = "✅ Added" + shoesSold + " sneakers to cart!";
    message.classList.add("completed");
    updateScreen();
}


