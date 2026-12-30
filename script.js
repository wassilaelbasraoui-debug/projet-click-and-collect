const products = [
    { id: 1, name: "Huile d'olive 1L", category: "alimentation", price: 85, icon: "🫒" },
    { id: 2, name: "Pâtes 500g", category: "alimentation", price: 12, icon: "🍝" },
    { id: 3, name: "Jus d'orange 1L", category: "boissons", price: 15, icon: "🧃" },
    { id: 4, name: "Eau minérale 1.5L", category: "boissons", price: 6, icon: "💧" },
    { id: 5, name: "Shampoing doux", category: "hygiene", price: 35, icon: "🧴" },
    { id: 6, name: "Gel douche", category: "hygiene", price: 28, icon: "🧼" },
    { id: 7, name: "Lessive liquide 2L", category: "maison", price: 65, icon: "🧺" },
    { id: 8, name: "Écouteurs sans fil", category: "electronique", price: 199, icon: "🎧" }
];

let cart = [];

function displayProducts(category = "all") {
    const grid = document.getElementById("products-grid");
    grid.innerHTML = "";

    const filtered = category === "all"
        ? products
        : products.filter(p => p.category === category);

    filtered.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <div class="product-icon">${product.icon}</div>
            <h3>${product.name}</h3>
            <p class="price">${product.price} DH</p>
            <button onclick="addToCart(${product.id})">Ajouter au panier</button>
        `;
        grid.appendChild(card);
    });
}

function filterProducts(category, btn) {
    document.querySelectorAll(".categories button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    displayProducts(category);
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCartUI();
}

function updateCartUI() {
    document.getElementById("cart-count").textContent = cart.length;
    const cartItems = document.getElementById("cart-items");
    cartItems.innerHTML = "";

    let total = 0;
    cart.forEach(item => {
        total += item.price;
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `<span>${item.name}</span><span>${item.price} DH</span>`;
        cartItems.appendChild(div);
    });

    document.getElementById("cart-total").textContent = total;
}

function updateMode() {
    const mode = document.querySelector('input[name="mode"]:checked').value;
    document.getElementById("selected-mode").textContent = mode;
}

function toggleCart() {
    document.getElementById("cart-modal").classList.toggle("hidden");
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Votre panier est vide !");
        return;
    }
    const mode = document.querySelector('input[name="mode"]:checked').value;
    alert(`Commande confirmée avec succès !\nMode : ${mode}\nArticles : ${cart.length}`);
    cart = [];
    updateCartUI();
    toggleCart();
}

displayProducts();