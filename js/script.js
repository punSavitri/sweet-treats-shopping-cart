//get the DOM elements and assign to variables
const cartContainer = document.getElementById("cart-container");
const productsContainer = document.getElementById("products-container");
const dessertCards = document.getElementById("dessert-card-container");
const cartBtn = document.getElementById("cart-btn");
const clearCartBtn = document.getElementById("clear-cart-btn");
const totalNumberOfItems = document.getElementById("total-items");
const cartSubTotal = document.getElementById("subtotal");
const cartTaxes = document.getElementById("taxes");
const cartTotal = document.getElementById("total");
const showHideCartSpan = document.getElementById("show-hide-cart");
let isCartShowing = false;

//define Dessert class
class Dessert {
  constructor(id, name, price, category) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
  }
}
//create an array of product lists using Dessert class new instance
const products = [
  new Dessert(1, "🧁 Vanilla Cupcakes (6 Pack)", 12.99, "Cupcake"),
  new Dessert(2, "🍪 French Macaron", 3.99, "Macaron"),
  new Dessert(3, "🎃🧁Pumpkin Cupcake", 3.99, "Cupcake"),
  new Dessert(4, "🧁🍫Chocolate Cupcake", 5.99, "Cupcake"),
  new Dessert(5, "🥨🍫 Chocolate Pretzels", 10.99, "Pretzel"),
  new Dessert(6, "🍦🍓 Strawberry Ice Cream", 2.99, "Ice Cream"),
  new Dessert(7, "🍪 Chocolate Macarons (4 Pack)", 9.99, "Macaron"),
  new Dessert(8, "🍓 Strawberry Pretzel", 4.99, "Pretzel"),
  new Dessert(9, "🧈🥜🍦Butter Pecan Ice Cream", 2.99, "Ice Cream"),
  new Dessert(10, "🍫🍦Rocky Road Ice Cream", 2.99, "Ice Cream"),
  new Dessert(11, "🍋🧁Lemon Cupcakes (4 Pack)", 12.99, "Cupcake"),
];
//assessing the products values and inject into HTML
products.forEach(({ name, id, price, category }) => {
  dessertCards.innerHTML += `
    <div class ="dessert-card">
    <h2>${name}</h2>
    <p class ="dessert-price"> £${price}</p>
    <p class="product-category">Category: ${category}</p>
    <button id=${id} class="btn add-to-cart-btn">Add to Cart</button>
    </div>`;
});
//Implement ShoppingCart class
class ShoppingCart {
  constructor(items, total, taxRate) {
    this.items = [];
    this.total = 0;
    this.taxRate = 8.25;
  }
  //the method is use to add item in the cart
  addItem(id, products) {
    let product = products.find((item) => item.id === id);
    const { name, price } = product;
    //push the product into cart's items array
    this.items.push(product);
    const totalCountPerProduct = {};
    this.items.forEach((dessert) => {
      totalCountPerProduct[dessert.id] =
        (totalCountPerProduct[dessert.id] || 0) + 1;
    });
    const currentProductCount = totalCountPerProduct[product.id];
    const currentProductCountSpan = document.getElementById(
      `product-count-for-id${product.id}`,
    );
    //condition if the product is already in the cart or not
    currentProductCount > 1
      ? (currentProductCountSpan.textContent = `${currentProductCount}x`)
      : (productsContainer.innerHTML += `<div class="product" id="dessert${id}">
      <p><span class="product-count" id="product-count-for-id${id}"></span>${name}</p>
      <p>£${price}</p>      
      </div>`);
  }
  //the method returns total number of items in the cart
  getCounts() {
    return this.items.length;
  }

  //this method allows user to clear the cart item
  clearCart() {
    const cartMessage = document.getElementById("cart-message");
    //condition to check if the shopping cart is empty or not
    if (!this.items.length) {
      cartMessage.textContent = "Your cart is already empty!";
      cartMessage.className = "cart-message error";
      return;
    }
    //ask user's confirmation
    const isCartCleared = confirm(
      "Are you sure you want to clear all items from your shopping cart?",
    );

    //cleared
    if (!isCartCleared) return;

    //clear shopping cart data
    this.items = [];
    this.total = 0;

    //update cart UI
    productsContainer.innerHTML = "";
    totalNumberOfItems.textContent = 0;
    cartSubTotal.textContent = "£0.00";
    cartTaxes.textContent = "£0.00";
    cartTotal.textContent = "£0.00";

    //display message
    cartMessage.textContent = "Your cart is already empty!";
    cartMessage.className = "cart-message success";
  }

  //this method return value of the taxRate
  calculateTaxes(amount) {
    return parseFloat(((this.taxRate / 100) * amount).toFixed(2));
  }

  //the method return total price of the cart when user adds an item, use reduce() method
  calculateTotal() {
    const subTotal = this.items.reduce((total, item) => total + item.price, 0);
    console.log("Sub total:", subTotal);

    const tax = this.calculateTaxes(subTotal);
    console.log("Tax:", tax);

    this.total = subTotal + tax;
    console.log("Total :", this.total);

    // update the HTML content of cart container, subTotal, taxes, total
    cartSubTotal.textContent = `£${subTotal.toFixed(2)}`;
    cartTaxes.textContent = `£${tax.toFixed(2)}`;
    cartTotal.textContent = `£${this.total.toFixed(2)}`;

    return this.total;
  }
}
//create new instance of ShoppingCart class and assign to variable
const cart = new ShoppingCart();
const addToCartBtns = document.getElementsByClassName("add-to-cart-btn");

//Use the spread operator(...) on the addToCartBtns variable to convert it into an array. Then, use the forEach method to iterate through the array.
[...addToCartBtns].forEach((btn) => {
  btn.addEventListener("click", (event) => {
    cart.addItem(Number(event.target.id), products);
    totalNumberOfItems.textContent = cart.getCounts();
    cart.calculateTotal();
  });
});
//added click event to update the status of cart container on the page
cartBtn.addEventListener("click", () => {
  isCartShowing = !isCartShowing;
  showHideCartSpan.textContent = isCartShowing ? "Hide" : "Show";
  cartContainer.style.display = isCartShowing ? "block" : "none";
});
//attach a click event to the cart clear cart button and bind the cart instance
clearCartBtn.addEventListener("click", cart.clearCart.bind(cart));
