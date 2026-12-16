// Store each selected product as an object containing its name and price.
const cart = [];

// Update the badge, item list and total whenever the cart changes.
function updateCartDisplay() {
  document.getElementById("cartCount").textContent = cart.length;

  const cartItems = document.getElementById("cartItems");
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "list-group-item text-muted";
    emptyItem.textContent = "Your cart is empty.";
    cartItems.appendChild(emptyItem);
  } else {
    cart.forEach((item) => {
      const listItem = document.createElement("li");
      listItem.className = "list-group-item d-flex justify-content-between";
      listItem.textContent = item.name;

      const price = document.createElement("span");
      price.className = "fw-semibold";
      price.textContent = `RM ${item.price.toFixed(2)}`;

      listItem.appendChild(price);
      cartItems.appendChild(listItem);
    });
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  document.getElementById("cartTotal").textContent = `RM ${total.toFixed(2)}`;
}

// Add a product to the cart and display a Bootstrap toast confirmation.
document.querySelectorAll(".add-cart").forEach((button) => {
  button.addEventListener("click", () => {
    const productName = button.dataset.name;
    const productPrice = Number(button.dataset.price);

    cart.push({ name: productName, price: productPrice });
    updateCartDisplay();

    document.getElementById("toastMessage").textContent = `${productName} added to your cart.`;
    bootstrap.Toast.getOrCreateInstance(document.getElementById("cartToast")).show();
  });
});

// Prevent the sample contact form from reloading the page.
document.querySelector(".contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (event.currentTarget.checkValidity()) {
    alert("Thank you! Your message has been received.");
    event.currentTarget.reset();
  } else {
    event.currentTarget.reportValidity();
  }
});

// Close the responsive navigation menu after a link is selected.
const menu = document.getElementById("menu");
document.querySelectorAll("#menu .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth < 992 && menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Set the initial cart display.
updateCartDisplay();
