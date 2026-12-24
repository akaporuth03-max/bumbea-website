// ======================================
// BUMBEA STORE SETTINGS
// ======================================

const STORE = {
  whatsapp: "2349040041973",
  currency: "₦"
};

// ======================================
// PRODUCT COLLECTION
// Images are in the main BUMBEA WEBSITE folder.
// ======================================

const products = [
  {
  id: 1,
  name: "Capri Jean",
  price: 8000,
  category: "capri jean",
  sizes: ["Small", "Medium"],
  colours: {
    Yellow: {
      stock: 1,
      images: ["yellow capri jean.jpeg"]
    },
    Red: {
      stock: 2,
      images: ["red capri jean.jpeg"]
    },
    Green: {
      stock: 1,
      images: ["green capri jean.jpeg"]
    },
    Pink: {
      stock: 2,
      images: ["pink capri jean 1.jpeg"]
    },
    White: {
      stock: 3,
      images: ["white capri jean.jpeg"]
    }
  }
},
  {
    id: 2,
    name: "Capcheck Combo",
    price: 12000,
    category: "sets",
    sizes: ["Small", "Medium"],
    colours: {
      Yellow: { stock: 0, images: ["checkers combo 5.jpeg"] },
      Green: { stock: 1, images: ["checkers combo 3.jpeg" ] },
      Pink: { stock: 1, images: ["checkers combo 1.jpeg"] },
      White: { stock: 1, images: ["checkers combo 2.jpeg"] },
      Red: { stock: 1, images: ["checkers combo 4.jpeg"] }
    }
  },

  {
    id: 3,
    name: "Checkers Crop Shirt",
    price: 6000,
    category: "checkers",
    sizes: ["Small", "Medium"],
    colours: {
      Yellow: { stock: 0, images: ["checkers top 5.jpeg"] },
      Green: { stock: 2, images: ["checkers top 3.jpeg"] },
      Red: { stock: 0, images: ["checkers top 4.jpeg"] },
      Purple: { stock: 0, images: ["checkers top 2.jpeg"] },
      "Mixed Colour": { stock: 0, images: ["checkers top 1.jpeg",] }
    }
  },

  {
    id: 4,
    name: "Basic Top",
    price: 4800,
    category: "basic tops",
    sizes: ["Small", "Medium"],
    colours: {
     yellow: { stock: 1, images: ["black and yellow top.jpeg"] },
      Pink: { stock: 1, images: ["pink top.jpeg"] },
      red: { stock: 1, images: ["red top.jpeg"] },
      
    }
  },

  
    {
  id: 5,
  name: "Belt Bum Shorts",
  price: 8000,
  category: "bumshorts",
  sizes: ["Small", "Medium"],
  colours: {
    Pink: {
      stock: 1,
      images: [
        "belt bumshort 1.jpeg",
        "belt bumshort 1b.jpeg"
      ]
    },
    White: {
      stock: 0,
      images: [
        "belt bumshort 2.jpeg",
        "belt bumshort 2b.jpeg"
      ]
    },
    Yellow: {
      stock: 0,
      images: [
        "belt bumshort 3.jpeg",
        "belt bumshort 3b.jpeg"
      ]
    }
  }
},

  {
    id: 6,
    name: "Jean Bum Shorts",
    price: 7000,
    category: "bumshorts",
    sizes: ["Small", "Medium"],
    colours: {
       jean: { stock: 1, images: ["bumshort jean1.jpeg"] },
       jean: { stock: 0, images: ["bumshort jean2.jpeg"] },
      
    }
  },

  {
    id: 7,
    name: "Hello Kitty Bum Shorts",
    price: 8000,
    category: "bumshorts",
    sizes: ["Small", "Medium"],
    colours: {
      pink: { stock: 0, images: ["hello kitty 2.jpeg"] },
      jean: { stock: 0, images: ["hello kitty bumshort 1.jpeg"] },
      
    }
  },

  {
    id: 8,
    name: "Kitty Bum Shorts",
    price: 6500,
    category: "bumshorts",
    sizes: ["Small", "Medium"],
    colours: {
      "Standard": { stock: 0, images: ["kitty bumshort.jpeg"] }
    }
  },

  {
    id: 9,
    name: "Rope Bum Shorts",
    price: 8000,
    category: "bumshorts",
    sizes: ["Small", "Medium"],
    colours: {
      "Standard": { stock: 1, images: ["rope bumshort.jpeg"] }
    }
  },

  {
    id: 10,
    name: "Bumshort and Top Combo",
    price: 12000,
    category: "sets",
    sizes: ["Small", "Medium"],
    colours: {
      "One design": { stock: 0, images: ["top and rope bumshort combo.jpeg"] }
    }
  },

  
  {
    id: 11,
    name: "Capribasic Combo",
    price: 12000,
    category: "sets",
    sizes: ["Small", "Medium"],
    colours: {
      Pink: { stock: 0, images: ["pink andblack combo.jpeg"] },
      Yellow: { stock: 0, images:  ["black and yellow combo.jpeg"] },
      Red: { stock: 1, images: ["red and black combo.jpeg"] }
    }
  },
  {
    id: 12,
    name: "Polka Dot Top & Bumshort Set",
    price: 12000,
    category: "sets",
    sizes: ["Small", "Medium"],
    colours: {
        Standard: {
            stock: 0,
            images: ["Navy Polka Dot Set.jpeg"]
        }
    }
},

{
    id: 13,
    name: "Striped Top & Heart Bumshort Set",
    price: 13000,
    category: "sets",
    sizes: ["Medium"],
    colours: {
        Standard: {
            stock: 0,
            images: ["Striped Top & Heart Bumshort.jpeg"]
        }
    }
},
{
  id: 14,
  name: "Flower Top",
  price: 8500,
  category: "basic top",
  sizes: ["One size"],
  colours: {
    "One colour": { stock: 1, images: ["flower top.jpeg"] }
  }
},
{
  id: 15,
  name: "Miami Top",
  price: 8500,
  category: "basic top",
  sizes: ["One size"],
  colours: {
    "One colour": { stock: 1, images: ["miami top.jpeg"] }
  }
},
{
  id: 16,
  name: "Not For Masses Top",
  price: 8000,
  category: "basic top",
  sizes: ["One size"],
  colours: {
    "One colour": { stock: 1, images: ["not for masses top.jpeg"] }
  }
},
{
  id: 17,
  name: "Not Your Body",
  price: 6500,
  category: "basic top",
  sizes: ["One size"],
  colours: {
    "Yellow": { stock: 1, images: ["not your body top.jpeg"] }
  }
},
{
  id: 18,
  name: "Not Your Body 2",
  price: 6500,
  category: "basic top",
  sizes: ["One size"],
  colours: {
    "Red": { stock: 1, images: ["not your body top 2.jpeg"] }
  }
},
{
  id: 19,
  name: "My Pleasure Top",
  price: 9000,
  category: "basic top",
  sizes: ["One size"],
  colours: {
    "One color": { stock: 1, images: ["my pleasure top.jpeg"] }
  }
},
{
  id: 20,
  name: "The Best Way Top",
  price: 9000,
  category: "basic top",
  sizes: ["One size"],
  colours: {
    "Red": { stock: 1, images: ["the best way top.jpeg"] }
  }
},
{
  id: 21,
  name: "The Best Way Top 2",
  price: 9000,
  category: "basic top",
  sizes: ["One size"],
  colours: {
    "White": { stock: 1, images: ["the best way top 2.jpeg"] }
  }
},
{
  id: 22,
  name: "Kai Top",
  price: 8000,
  category: "basic top",
  sizes: ["One size"],
  colours: {
    "One colour": { stock: 1, images: ["Kai top.jpeg"] }
  }
},
{
  id: 23,
  name: "Spider Top",
  price: 10000,
  category: "basic top",
  sizes: ["One size"],
  colours: {
    "One colour": { stock: 0, images: ["spider top.jpeg"] }
  }
},
{
    id: 24,
    name: "Bubble Pant",
    price: 12000,
    category: "sets",
    sizes: ["Yellow", "Pink"],
    colours: {
        "Yellow": {
            stock: 2,
            images: ["yellow bubble pant.jpeg"]
        },
        "Pink": {
            stock: 1,
            images: ["pink bubble pant.jpeg"]
        }
    }
},
{
    id: 25,
    name: "Smiling Crop Shirt",
    price: 6000,
    category: "crop shirts",
    sizes: ["Medium"],
    colours: {
        "Lilac": {
            stock: 1,
            images: ["crop shirt 1.jpeg"]
        },
        "Blue": {
            stock: 1,
            images: ["crop shirt 2.jpeg"]
        },
        "Yellow": {
            stock: 0,
            images: ["crop shirt 3.jpeg"]
        },
        "Peach": {
            stock: 0,
            images: ["crop shirt 4.jpeg"]
        },
        "Pink": {
            stock: 1,
            images: ["crop shirt 5.jpeg"]
        }
    }
},
{
    id: 26,
    name: "Yellow Print Baggy Jean",
    price: 10000,
    category: "baggy jean",
    sizes: ["Large"],
    colours: {
        "Yellow Print": {
            stock: 1,
            images: ["yellow baggy jean.jpeg"]
        }
    }
},
{
    id: 27,
    name: "Black Baggy Jean",
    price: 10000,
    category: "baggy jean",
    sizes: ["Large"],
    colours: {
        "Black": {
            stock: 0,
            images: ["black baggy jean.jpeg"]
        }
    }
},
{
    id: 28,
    name: "Miu Miu Baggy Jean",
    price: 9500,
    category: "baggy jean",
    sizes: ["Medium"],
    colours: {
        "Blue": {
            stock: 1,
            images: ["miu miu baggy jean.jpeg"]
        }
    }
},
{
    id: 29,
    name: "Cherry Baggy Jean",
    price: 8000,
    category: "baggy jean",
    sizes: ["Medium"],
    colours: {
        "Blue": {
            stock: 1,
            images: ["cherry baggy jean.jpeg"]
        }
    }
},
{

id: 30,

    name: "Light Blue Baggy Jean",

    price: 10000,

    category: "baggy jean",

    sizes: ["Small"],

    colours: {

        "Light Blue": {

            stock: 0,

            images: ["light blue baggy jean.jpeg"]

        }

    }

},
];

// ======================================
// STORE ELEMENTS
// ======================================

let cart = JSON.parse(localStorage.getItem("bumbeaCart") || "[]");

const productGrid = document.getElementById("productGrid");
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");

function formatPrice(price) {
  return STORE.currency + price.toLocaleString("en-NG");
}

function productStock(product) {
  return Object.values(product.colours).reduce(
    (total, colour) => total + colour.stock, 0
  );
}

function imagePath(filename) {
  return filename ? encodeURI(filename) : "";
}

function imageFallback(image) {
  image.onerror = null;
  image.src = "https://placehold.co/500x600/fce4ef/9b5575?text=Bumbea";
}

// ======================================
// DISPLAY PRODUCTS
// ======================================

function displayProducts(category = "all") {
  if (!productGrid) return;

  const filtered = category === "all"
    ? products
    : products.filter(product => product.category === category);

  productGrid.innerHTML = filtered.map(product => {
    const stock = productStock(product);

    const firstColour = Object.values(product.colours)[0];
    const firstImage = firstColour?.images?.[0] || "";

    return `
      <article class="product-card">
a
        <div class="product-image">
        ${stock === 0 ? '<span class="sold-out-badge">SOLD OUT</span>' : ''}
          <img
            src="${imagePath(firstImage)}"
            alt="${product.name}"
            onerror="imageFallback(this)"
          >
        </div>

        <div class="product-info">
          <h3>${product.name}</h3>

          <p class="product-price">
            ${formatPrice(product.price)}
          </p>

          <p>${stock > 0 ? stock + " available" : "Sold out"}</p>

          <button
            class="add-button"
            onclick="openProduct(${product.id})"
            ${stock === 0 ? "disabled" : ""}
          >
            ${stock === 0 ? "SOLD OUT" : "VIEW PRODUCT"}
          </button>

        </div>
      </article>
    `;
  }).join("");
}

// ======================================
// PRODUCT DETAILS AND COLOUR GALLERY
// ======================================

const productModal = document.createElement("div");
productModal.id = "productModal";
productModal.className = "product-modal";
document.body.appendChild(productModal);

let selectedProduct = null;

function openProduct(productId) {
  selectedProduct = products.find(p => p.id === productId);

  if (!selectedProduct) return;

  const colours = Object.entries(selectedProduct.colours);

  const allAvailable = colours.find(
    ([name, data]) => data.stock > 0
  );

  if (!allAvailable) return;

  const [allColour] = allAvailable;
  const firstColour  = allColour;

  productModal.innerHTML = `
    <div class="product-modal-content">

      <button class="close-modal" onclick="closeProduct()">
        ×
      </button>

      <div id="productGallery"></div>

      <h2>${selectedProduct.name}</h2>

      <p class="product-price">
        ${formatPrice(selectedProduct.price)}
      </p>

      <label for="productColour">Choose your colour</label>

      <select id="productColour" onchange="changeColour()">
        ${colours.map(([colour, data]) => `
          <option
            value="${colour}"
            ${data.stock === 0 ? "disabled" : ""}
            ${colour === firstColour ? "selected" : ""}
          >
            ${colour} ${data.stock === 0 ? "(Sold Out)" : ""}
          </option>
        `).join("")}
      </select>

      <div id="colourStock"></div>

      ${selectedProduct.sizes.length ? `
        <label for="productSize">Choose your size</label>

        <select id="productSize">
          ${selectedProduct.sizes.map(size => `
            <option value="${size}">${size}</option>
          `).join("")}
        </select>
      ` : ""}

      <label for="productQuantity">Quantity</label>

      <input
        type="number"
        id="productQuantity"
        min="1"
        value="1"
      >

      <button class="add-button" onclick="addSelectedProduct()">
        ADD TO BAG
      </button>

    </div>
  `;

  productModal.classList.add("active");

  changeColour();
}

function changeColour() {
  const colour = document.getElementById("productColour").value;
  const variant = selectedProduct.colours[colour];

  const gallery = document.getElementById("productGallery");

  const photos = variant.images;

  gallery.innerHTML = photos.length
    ? `
      <div class="main-product-photo">
        <img
          id="mainVariantImage"
          src="${imagePath(photos[0])}"
          alt="${selectedProduct.name} ${colour}"
          onerror="imageFallback(this)"
        >
      </div>

      <div class="product-thumbnails">
        ${photos.map((photo, index) => `
          <img
            src="${imagePath(photo)}"
            alt="${colour} photo ${index + 1}"
            onclick="selectGalleryImage('${encodeURIComponent(photo)}')"
            onerror="this.style.display='none'"
          >
        `).join("")}
      </div>
    `
    : `
      <div class="main-product-photo">
        <p>Product photo coming soon</p>
      </div>
    `;

  document.getElementById("colourStock").textContent =
    `${variant.stock} available in ${colour}`;

  const quantityInput = document.getElementById("productQuantity");
  quantityInput.max = variant.stock;
  quantityInput.value = 1;
}

function selectGalleryImage(photo) {
  const mainImage = document.getElementById("mainVariantImage");

  if (mainImage) {
    mainImage.src = imagePath(decodeURIComponent(photo));
  }
}

function closeProduct() {
  productModal.classList.remove("active");
}

// ======================================
// ADD TO CART
// ======================================

function addSelectedProduct() {
  const colour = document.getElementById("productColour").value;
  const sizeElement = document.getElementById("productSize");
  const size = sizeElement ? sizeElement.value : "Not specified";

  const quantity = Number(
    document.getElementById("productQuantity").value
  );

  const available = selectedProduct.colours[colour].stock;

  if (!Number.isInteger(quantity) || quantity < 1) {
    alert("Please enter a valid quantity.");
    return;
  }

  const cartKey = `${selectedProduct.id}-${colour}-${size}`;

  const existingItem = cart.find(item => item.cartKey === cartKey);

  const alreadyAdded = existingItem ? existingItem.quantity : 0;

  if (alreadyAdded + quantity > available) {
    alert(`Only ${available} ${colour} item(s) are available.`);
    return;
  }

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      cartKey,
      id: selectedProduct.id,
      name: selectedProduct.name,
      price: selectedProduct.price,
      colour,
      size,
      quantity
    });
  }

  saveCart();
  updateCart();
  closeProduct();
  openCart();

}

// ======================================
// SAVE CART
// ======================================

function saveCart() {
  localStorage.setItem("bumbeaCart", JSON.stringify(cart));
}

// ======================================
// UPDATE CART
// ======================================

function updateCart() {
  const cartCount = document.getElementById("cartCount");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  if (!cartCount || !cartItems || !cartTotal) return;

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  cartCount.textContent = totalQuantity;

  cartItems.innerHTML = cart.length
    ? cart.map(item => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <p>Colour: ${item.colour}</p>
          <p>Size: ${item.size}</p>
          <p>
            ${formatPrice(item.price)} × ${item.quantity}
          </p>
        </div>

        <button
          class="remove-item"
          onclick="removeFromCart('${item.cartKey}')"
        >
          Remove
        </button>
      </div>
    `).join("")
    : "<p>Your shopping bag is empty.</p>";

  cartTotal.textContent =
    "Total: " + formatPrice(totalPrice);
}

// ======================================
// REMOVE FROM CART
// ======================================

function removeFromCart(cartKey) {
  cart = cart.filter(item => item.cartKey !== cartKey);

  saveCart();
  updateCart();
}

// ======================================
// OPEN AND CLOSE CART
// ======================================

function openCart() {
  if (cartPanel) cartPanel.classList.add("open");
  if (overlay) overlay.classList.add("show");
}

function closeCart() {
  if (cartPanel) cartPanel.classList.remove("open");
  if (overlay) overlay.classList.remove("show");
}

document.getElementById("cartButton")
  ?.addEventListener("click", openCart);

document.getElementById("closeCart")
  ?.addEventListener("click", closeCart);

overlay?.addEventListener("click", closeCart);

// ======================================
// CATEGORY FILTER
// ======================================

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {

    document.querySelector(".category.active")
      ?.classList.remove("active");

    button.classList.add("active");

    displayProducts(button.dataset.category);
  });
});

// ======================================
// WHATSAPP CHECKOUT
// ======================================

document.getElementById("checkoutButton")
  ?.addEventListener("click", () => {

    if (!cart.length) {
      alert("Your shopping bag is empty!");
      return;
    }

    let message = "Hello Bumbea! I want to place an order:\n\n";

    cart.forEach(item => {
      message +=
        `${item.name}\n` +
        `Colour: ${item.colour}\n` +
        `Size: ${item.size}\n` +
        `Quantity: ${item.quantity}\n` +
        `Price: ${formatPrice(item.price * item.quantity)}\n\n`;
    });

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity, 0
    );

    message += `Total: ${formatPrice(total)}\n\n`;
    message += "Please guide me on payment and delivery.";

   window.open(
    `https://wa.me/2349040041973?text=${encodeURIComponent(message)}`,
    "_blank"
);
});
  

// ======================================
// WHATSAPP CONTACT LINKS
// ======================================

document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
    link.href = "https://wa.me/2349040041973";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
});

// ======================================
// COMPLAINT FORM
// ======================================

document.getElementById("complaintForm")
  ?.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("customerName").value;
    const email = document.getElementById("customerEmail").value;
    const message = document.getElementById("customerMessage").value;

    const text =
      `Hello Bumbea, my name is ${name}.\n` +
      `Email: ${email}\n` +
      `Message: ${message}`;

    window.open(
      `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  });

// ======================================
// FOOTER YEAR
// ======================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ======================================
// INITIALISE STORE
// ======================================

displayProducts("__none__");
updateCart();

// SHOP PAGE CATEGORY BUTTONS
const shopCategories = document.getElementById("shopCategories");
const isShopPage = window.location.pathname.endsWith("shop.html");

if (shopCategories && isShopPage) {
  const categories = [
    ["All Products", "all"],
    ["Trendings", "trending"],
    ["Gowns", "gowns"],
    ["Sets", "sets"],
    ["Two Piece", "two piece"],
    ["Jumpsuit", "jumpsuit"],
    ["Checkers Crop Shirt", "checkers crop shirt"],
    ["Crop Shirts", "crop shirts"],
    ["Basic Top", "basic top"],
    ["Baggy Jeans", "baggy jeans"],
    ["Jorts", "jorts"],
    ["Bumshort", "bumshort"],
    ["Classy Tops", "classy tops"],
    ["Leggings", "leggings"],
    ["Capri Jeans", "capri jeans"],
    ["Capri Pants", "capri pants"],
    ["Romper", "romper"]
  ];

  shopCategories.innerHTML = categories.map(([name, value]) =>
    `<button class="category" data-category="${value}">${name}</button>`
  ).join("");

  shopCategories.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;

    displayProducts(button.dataset.category);
  });
}