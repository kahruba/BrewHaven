/* BrewHaven Product List */
let products = [
    // =========================
    // COFFEE ITEMS
    // =========================
    {
        id: 1,
        name: "Espresso",
        category: "Coffee",
        price: 18,
        description: "Strong and rich classic coffee.",
        image: "images/espresso/espresso.png"
    },
    {
        id: 2,
        name: "Cappuccino",
        category: "Coffee",
        price: 22,
        description: "Espresso with steamed milk and foam.",
        image: "images/cappuccino/cappuccino.png"
    },
    {
        id: 3,
        name: "Latte",
        category: "Coffee",
        price: 25,
        description: "Smooth coffee with creamy milk.",
        image: "images/latte/latte.png"
    },
    {
        id: 4,
        name: "Americano",
        category: "Coffee",
        price: 20,
        description: "Rich espresso with hot water.",
        image: "images/americano/americano.png"
    },
    // =========================
    // ICED COFFEE ITEMS
    // =========================
    {
        id: 12,
        name: "Iced Americano",
        category: "Iced Coffee",
        price: 22,
        description: "Refreshing espresso served over ice.",
        image: "images/iced americano/iced americano.png"
    },
    {
        id: 13,
        name: "Iced Latte",
        category: "Iced Coffee",
        price: 27,
        description: "Chilled espresso mixed with cold milk.",
        image: "images/iced latte/iced latte.png"
    },
    {
        id: 14,
        name: "Iced Mocha",
        category: "Iced Coffee",
        price: 30,
        description: "Cold coffee blended with chocolate and milk.",
        image: "images/iced mocha/iced mocha.png"
    },
    {
        id: 15,
        name: "Iced Caramel Latte",
        category: "Iced Coffee",
        price: 32,
        description: "Creamy iced latte with sweet caramel.",
        image: "images/iced caramel latte/iced caramel latte.png"
    },
    // =========================
    // TEA ITEMS
    // =========================
    {
        id: 5,
        name: "Green Tea",
        category: "Tea",
        price: 12,
        description: "Refreshing green tea.",
        image: "images/greentea/greentea.png"
    },
    {
        id: 6,
        name: "Milk Tea",
        category: "Tea",
        price: 10,
        description: "Classic tea with fresh milk.",
        image: "images/milktea/milktea.png"
    },
    // =========================
    // FOOD ITEMS
    // =========================
    {
        id: 7,
        name: "Chocolate Cake",
        category: "Food",
        price: 15,
        description: "Soft and delicious chocolate cake.",
        image: "images/cake/cake.png"
    },
    {
        id: 8,
        name: "Chicken Sandwich",
        category: "Food",
        price: 20,
        description: "Fresh sandwich with chicken filling.",
        image: "images/sandwich/sandwich.png"
    },
    {
        id: 10,
        name: "Butter Croissant",
        category: "Food",
        price: 14,
        description: "Freshly baked croissant with buttery layers.",
        image: "images/butter croissant/butter croissant.png"
    },
    {
        id: 11,
        name: "Chocolate Croissant",
        category: "Food",
        price: 18,
        description: "Flaky croissant filled with rich chocolate.",
        image: "images/chocolate croissant/chocolate croissant.png"
    },
    {
        id: 17,
        name: "Chicken Burger",
        category: "Food",
        price: 38,
        description: "Crispy chicken patty with lettuce and mayo.",
        image: "images/burger/burger.png"
    }
];
// =========================
// DISPLAY PRODUCTS
// =========================
function displayProducts(productList) {
    let container = document.getElementById("productContainer");
    container.innerHTML = "";
    if (productList.length === 0) {
        container.innerHTML =
            "<h4 class='text-center'>No products found!</h4>";
        return;
    }
    productList.forEach(function(product) {
        let card = document.createElement("div");
        card.className = "col-lg-4 col-md-6";
        card.innerHTML = `
            <div class="product-card">
                <img src="${product.image}"
                     alt="${product.name}"
                     class="product-image">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <div class="product-bottom">
                        <div class="product-details">
                            <span class="product-category">
                                ${product.category}
                            </span>
                            <h4>$ ${product.price}</h4>
                        </div>
                        <button class="btn btn-coffee"
                            onclick="addToCart(${product.id})">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}
// =========================
// FILTER PRODUCTS
// =========================
function filterProducts(category, button) {
    let filteredProducts;
    if (category === "All") {
        filteredProducts = products;
    } else {
        filteredProducts = products.filter(function(product) {
            return product.category === category;
        });
    }
    displayProducts(filteredProducts);
    document.querySelectorAll(".btn-category").forEach(function(btn) {
        btn.classList.remove("active");
    });
    button.classList.add("active");
    document.getElementById("searchInput").value = "";
}
// =========================
// SEARCH PRODUCTS
// =========================
document.getElementById("searchInput").addEventListener("input", function() {
    let searchValue = this.value.toLowerCase();
    let filteredProducts = products.filter(function(product) {
        return product.name.toLowerCase().includes(searchValue) ||
               product.category.toLowerCase().includes(searchValue);
    });
    displayProducts(filteredProducts);
});
// =========================
// ADD TO CART
// =========================
function addToCart(productId) {
    // Check customer login
    let currentCustomerId = localStorage.getItem("currentCustomerId");
    if (!currentCustomerId) {
        alert("Please login first to add products to your cart!");
        window.location.href = "login.html";
        return;
    }
    // Get all customer carts
    let allCarts = JSON.parse(localStorage.getItem("customerCarts")) || {};
    let cart = allCarts[currentCustomerId] || [];
    // Find selected product
    let selectedProduct = products.find(function(product) {
        return product.id === productId;
    });
    if (!selectedProduct) {
        return;
    }
    // Check existing product
    let existingProduct = cart.find(function(item) {
        return item.id === productId;
    });
    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            id: selectedProduct.id,
            name: selectedProduct.name,
            price: selectedProduct.price,
            image: selectedProduct.image,
            quantity: 1
        });
    }
    // Save customer-specific cart
    allCarts[currentCustomerId] = cart;
    localStorage.setItem("customerCarts", JSON.stringify(allCarts));
    updateCartCount();
    alert(selectedProduct.name + " added to cart!");
}
// =========================
// UPDATE CART COUNT
// =========================
function updateCartCount() {
    let currentCustomerId = localStorage.getItem("currentCustomerId");
    let allCarts = JSON.parse(localStorage.getItem("customerCarts")) || {};
    let cart = currentCustomerId ? (allCarts[currentCustomerId] || []) : [];
    let totalItems = 0;
    cart.forEach(function(item) {
        totalItems += item.quantity;
    });
    let cartCountElement = document.getElementById("cartCount");
    if (cartCountElement) {
        cartCountElement.innerText = totalItems;
    }
}
// =========================
// INITIAL DISPLAY
// =========================
displayProducts(products);
updateCartCount();



