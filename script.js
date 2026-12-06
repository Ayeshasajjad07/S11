// ==========================================
// GLOWÉ BEAUTY - COMPLETE JAVASCRIPT
// ==========================================

// PRODUCT DATABASE

const products = [
  {
    id: 1,
    name: "Vitamin C Serum",
    category: "Skincare",
    price: 18,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700",
    description: "A refreshing Vitamin C serum designed to brighten and hydrate your skin. Add this simple step to your daily skincare routine."
  },
  {
    id: 2,
    name: "Hydrating Face Cream",
    category: "Skincare",
    price: 20,
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700",
    description: "A nourishing face cream that helps keep your skin soft, comfortable and hydrated throughout the day."
  },
  {
    id: 3,
    name: "Luxury Lipstick",
    category: "Makeup",
    price: 12,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=700",
    description: "A beautiful lipstick with rich colour and a smooth finish. Perfect for everyday makeup and special occasions."
  },
  {
    id: 4,
    name: "Beauty Foundation",
    category: "Makeup",
    price: 22,
    image: "https://images.unsplash.com/photo-1631214540242-6c9f6b9b6e47?w=700",
    description: "A lightweight foundation designed to give your makeup a smooth and natural-looking finish."
  },
  {
    id: 5,
    name: "Rose Face Toner",
    category: "Skincare",
    price: 15,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=700",
    description: "A refreshing rose toner for an enjoyable and simple skincare routine."
  },
  {
    id: 6,
    name: "Luxury Perfume",
    category: "Fragrance",
    price: 25,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700",
    description: "An elegant fragrance with a beautiful scent for your everyday collection."
  },
  {
    id: 7,
    name: "Makeup Brush Set",
    category: "Accessories",
    price: 16,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700",
    description: "A versatile collection of makeup brushes for easy and smooth makeup application."
  },
  {
    id: 8,
    name: "Glow Face Mask",
    category: "Skincare",
    price: 10,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700",
    description: "A gentle face mask for a refreshing addition to your beauty routine."
  }
];


// ELEMENTS

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");

const mainContent = document.querySelector("main");
const detailsPage = document.getElementById("detailsPage");
const cartPage = document.getElementById("cartPage");

const cartButton = document.getElementById("cartButton");
const mobileCartButton = document.getElementById("mobileCartButton");
const cartBack = document.getElementById("cartBack");
const detailsBack = document.getElementById("detailsBack");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const mobileCartCount = document.getElementById("mobileCartCount");

const cartEmpty = document.getElementById("cartEmpty");
const cartProductCount = document.getElementById("cartProductCount");
const summaryQuantity = document.getElementById("summaryQuantity");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartTotal = document.getElementById("cartTotal");

const detailsImage = document.getElementById("detailsImage");
const detailsName = document.getElementById("detailsName");
const detailsCategory = document.getElementById("detailsCategory");
const detailsPrice = document.getElementById("detailsPrice");
const detailsDescription = document.getElementById("detailsDescription");
const detailsAdd = document.getElementById("detailsAdd");

const checkoutButton = document.getElementById("checkoutButton");
const checkoutForm = document.getElementById("checkoutForm");
const orderForm = document.getElementById("orderForm");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const toast = document.getElementById("toast");


// CART STORAGE

let cart = [];

try {
  const savedCart = JSON.parse(localStorage.getItem("gloweBeautyCart"));
  if (Array.isArray(savedCart)) {
    cart = savedCart.filter(item =>
      products.some(product => product.id === item.id) &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
    );
  }
} catch (error) {
  cart = [];
}

let selectedProduct = null;
let toastTimer;


// PRICE FORMAT

function money(amount) {
  return "$" + amount.toFixed(2);
}


// SAVE CART

function saveCart() {
  localStorage.setItem("gloweBeautyCart", JSON.stringify(cart));
}


// SHOW TOAST

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}


// ==========================================
// DISPLAY PRODUCTS
// ==========================================

function displayProducts(list = products) {

  if (!productGrid) return;

  productGrid.innerHTML = "";

  if (emptyMessage) {
    emptyMessage.hidden = list.length !== 0;
  }

  list.forEach(product => {

    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image}"
             alt="${product.name}"
             loading="lazy">
      </div>

      <div class="product-info">

        <span class="product-category">
          ${product.category}
        </span>

        <h3>${product.name}</h3>

        <p class="product-price">
          ${money(product.price)}
        </p>

        <div class="product-buttons">

          <button class="details-btn"
                  data-action="details"
                  data-id="${product.id}">
            Details
          </button>

          <button class="add-btn"
                  data-action="add"
                  data-id="${product.id}">
            Add to Cart
          </button>

        </div>

      </div>
    `;

    const img = card.querySelector("img");

    img.addEventListener("error", function() {
      this.style.visibility = "hidden";
      this.parentElement.style.background =
        "linear-gradient(135deg, #f1ddd4, #e8c8bd)";
      this.alt = "Product image unavailable";
    }, { once: true });

    productGrid.appendChild(card);

  });

}


// ==========================================
// ADD TO CART
// ==========================================

function addToCart(id) {

  const product = products.find(p => p.id === Number(id));

  if (!product) return;

  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      quantity: 1
    });
  }

  updateCart();

  showToast(product.name + " added to your bag!");
}


// ==========================================
// INCREASE QUANTITY
// ==========================================

function increaseQuantity(id) {

  const item = cart.find(p => p.id === Number(id));

  if (!item) return;

  item.quantity++;

  updateCart();
}


// ==========================================
// DECREASE QUANTITY
// ==========================================

function decreaseQuantity(id) {

  const item = cart.find(p => p.id === Number(id));

  if (!item) return;

  item.quantity--;

  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== Number(id));
  }

  updateCart();
}


// ==========================================
// REMOVE PRODUCT
// ==========================================

function removeProduct(id) {

  const product = products.find(p => p.id === Number(id));

  cart = cart.filter(item => item.id !== Number(id));

  updateCart();

  showToast(product ? product.name + " removed." : "Product removed.");
}


// ==========================================
// UPDATE CART PAGE
// ==========================================

function updateCart() {

  let totalQuantity = 0;
  let grandTotal = 0;

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);

    if (product) {
      totalQuantity += item.quantity;
      grandTotal += product.price * item.quantity;
    }
  });

  // Header Bag Number

  if (cartCount) {
    cartCount.textContent = totalQuantity;
  }

  if (mobileCartCount) {
    mobileCartCount.textContent = totalQuantity;
  }

  if (summaryQuantity) {
    summaryQuantity.textContent = totalQuantity;
  }

  if (cartProductCount) {
    cartProductCount.textContent =
      totalQuantity + " items in your bag";
  }

  if (cartSubtotal) {
    cartSubtotal.textContent = money(grandTotal);
  }

  if (cartTotal) {
    cartTotal.textContent = money(grandTotal);
  }

  if (!cartItems) return;

  cartItems.innerHTML = "";

  if (cart.length === 0) {

    cartEmpty.hidden = false;

    return;
  }

  cartEmpty.hidden = true;

  cart.forEach(item => {

    const product = products.find(p => p.id === item.id);

    if (!product) return;

    const itemTotal = product.price * item.quantity;

    const row = document.createElement("div");

    row.className = "cart-item";

    row.innerHTML = `

      <img src="${product.image}" alt="${product.name}">

      <div class="cart-item-info">

        <h3>${product.name}</h3>

        <p>${product.category}</p>

        <p>Unit Price: ${money(product.price)}</p>

        <div class="quantity-controls">

          <button data-action="minus"
                  data-id="${product.id}"
                  aria-label="Decrease quantity">
            −
          </button>

          <strong>${item.quantity}</strong>

          <button data-action="plus"
                  data-id="${product.id}"
                  aria-label="Increase quantity">
            +
          </button>

        </div>

        <button class="remove-btn"
                data-action="remove"
                data-id="${product.id}">
          Remove Product
        </button>

      </div>

      <div class="item-total">
        ${money(itemTotal)}
      </div>

    `;

    const img = row.querySelector("img");

    img.addEventListener("error", function() {
      this.style.visibility = "hidden";
      this.style.background = "#ead4cc";
    }, { once: true });

    cartItems.appendChild(row);

  });

  saveCart();

}


// ==========================================
// SHOW DIFFERENT PAGES
// ==========================================

function showPage(page) {

  mainContent.hidden = page !== "home";
  detailsPage.hidden = page !== "details";
  cartPage.hidden = page !== "cart";

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (page === "cart") {
    updateCart();
  }

  if (navLinks) {
    navLinks.classList.remove("active");
  }

  if (menuToggle) {
    menuToggle.setAttribute("aria-expanded", "false");
  }
}


// ==========================================
// OPEN PRODUCT DETAILS
// ==========================================

function openDetails(id) {

  const product = products.find(p => p.id === Number(id));

  if (!product) return;

  selectedProduct = product;

  detailsImage.src = product.image;
  detailsImage.alt = product.name;

  detailsCategory.textContent = product.category;
  detailsName.textContent = product.name;
  detailsPrice.textContent = money(product.price);
  detailsDescription.textContent = product.description;

  showPage("details");
}


// ==========================================
// PRODUCT GRID BUTTONS
// ==========================================

productGrid.addEventListener("click", function(event) {

  const button = event.target.closest("button[data-action]");

  if (!button) return;

  const action = button.dataset.action;
  const id = button.dataset.id;

  if (action === "add") {
    addToCart(id);
  }

  if (action === "details") {
    openDetails(id);
  }

});


// ADD FROM DETAILS PAGE

detailsAdd.addEventListener("click", function() {

  if (!selectedProduct) return;

  addToCart(selectedProduct.id);

  showPage("cart");

});


// DETAILS BACK

detailsBack.addEventListener("click", function() {
  showPage("home");
});


// ==========================================
// CART NAVIGATION
// ==========================================

cartButton.addEventListener("click", function() {
  showPage("cart");
});

mobileCartButton.addEventListener("click", function() {
  showPage("cart");
});

cartBack.addEventListener("click", function() {
  showPage("home");
});


// ==========================================
// CART PLUS / MINUS / REMOVE
// ==========================================

cartItems.addEventListener("click", function(event) {

  const button = event.target.closest("button[data-action]");

  if (!button) return;

  const action = button.dataset.action;
  const id = button.dataset.id;

  if (action === "plus") {
    increaseQuantity(id);
  }

  if (action === "minus") {
    decreaseQuantity(id);
  }

  if (action === "remove") {
    removeProduct(id);
  }

});


// ==========================================
// SEARCH
// ==========================================

searchInput.addEventListener("input", filterProducts);


// ==========================================
// FILTER PRODUCTS
// ==========================================

let currentFilter = "all";

function filterProducts() {

  const search = searchInput.value.toLowerCase().trim();

  const filtered = products.filter(product => {

    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search);

    const matchesCategory =
      currentFilter === "all" ||
      product.category.toLowerCase() === currentFilter.toLowerCase();

    return matchesSearch && matchesCategory;

  });

  displayProducts(filtered);
}


document.querySelectorAll(".filter-btn").forEach(button => {

  button.addEventListener("click", function() {

    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.remove("active");
    });

    this.classList.add("active");

    currentFilter = this.dataset.filter;

    filterProducts();

  });

});


// ==========================================
// MOBILE MENU
// ==========================================

menuToggle.addEventListener("click", function() {

  navLinks.classList.toggle("active");

  menuToggle.setAttribute(
    "aria-expanded",
    navLinks.classList.contains("active")
  );

});

navLinks.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", function() {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });

});


// ==========================================
// EMPTY CART SHOPPING BUTTON
// ==========================================

document.getElementById("emptyShopButton").addEventListener("click", function() {
  showPage("home");
});


// ==========================================
// CHECKOUT
// ==========================================

checkoutButton.addEventListener("click", function() {

  if (cart.length === 0) {
    showToast("Your shopping bag is empty.");
    return;
  }

  checkoutForm.hidden = false;

  checkoutForm.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

});


// ==========================================
// PLACE ORDER
// ==========================================

orderForm.addEventListener("submit", function(event) {

  event.preventDefault();

  if (cart.length === 0) {
    showToast("Your bag is empty.");
    return;
  }

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();

  if (!name || !phone || !address) {
    showToast("Please complete all details.");
    return;
  }

  let orderText = "Glowé Beauty Order\n\n";

  orderText += "Customer: " + name + "\n";
  orderText += "Phone: " + phone + "\n";
  orderText += "Address: " + address + "\n\n";

  orderText += "Products:\n";

  let total = 0;

  cart.forEach(item => {

    const product = products.find(p => p.id === item.id);

    if (!product) return;

    const lineTotal = product.price * item.quantity;

    total += lineTotal;

    orderText +=
      product.name +
      " | Quantity: " + item.quantity +
      " | Total: " + money(lineTotal) + "\n";

  });

  orderText += "\nGrand Total: " + money(total);

  showToast("Order details prepared successfully!");

  // Demo checkout: show the order details.
  alert(orderText);

  cart = [];

  saveCart();
  updateCart();

  orderForm.reset();
  checkoutForm.hidden = true;

  showPage("home");

});


// ==========================================
// INITIALIZE WEBSITE
// ==========================================

displayProducts();
updateCart();

