
const products = [
    {id: 1, name: "Notebook", price: 120, emoji: "📓"},
    {id: 2, name: "Pen Pack", price: 80, emoji: "🖊️"},
    {id: 3, name: "Headphones", price: 650, emoji: "🎧"},
    {id: 4, name: "Watch", price: 900, emoji: "⌚"},
    {id: 5, name: "Backpack", price: 750, emoji: "🎒"},
    {id: 6, name: "Bottle", price: 250, emoji: "🍶"},
    {id: 7, name: "Keyboard", price: 550, emoji: "⌨️"},
    {id: 8, name: "Mouse", price: 350, emoji: "🖱️"}
];

let cart = JSON.parse(localStorage.getItem("cart") || "{}");

const productBox = document.getElementById("products");
const cartBox = document.getElementById("cart");

// Format price
function money(amount) {
    return amount.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR"
    });
}

// Display products
function showProducts() {
    productBox.innerHTML = "";

    products.forEach(p => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <div class="emoji">${p.emoji}</div>
            <h3>${p.name}</h3>
            <p>${money(p.price)}</p>
            <button onclick="addToCart(${p.id})">
                Add to Cart
            </button>
        `;

        productBox.appendChild(card);
    });
}

// Add product
function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    saveCart();
}

// Change quantity
function changeQuantity(id, delta) {
    cart[id] = (cart[id] || 0) + delta;

    if (cart[id] <= 0) {
        delete cart[id];
    }

    saveCart();
}

// Remove product
function removeItem(id) {
    delete cart[id];
    saveCart();
}

// Calculate totals
function totals() {
    const subtotal = Object.keys(cart).reduce((sum, id) => {
        const p = products.find(x => x.id === Number(id));
        return sum + p.price * cart[id];
    }, 0);

    const delivery = subtotal > 0 && subtotal < 500 ? 40 : 0;

    return {
        subtotal,
        delivery,
        total: subtotal + delivery
    };
}

// Save cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

// Display cart
function renderCart() {
    cartBox.innerHTML = "";

    if (Object.keys(cart).length === 0) {
        cartBox.textContent = "Your cart is empty!";
    }

    Object.keys(cart).forEach(id => {
        const p = products.find(x => x.id === Number(id));

        const item = document.createElement("div");
        item.className = "cart-item";

        item.innerHTML = `
            <div>
                <b>${p.name}</b>
                <p>${money(p.price * cart[id])}</p>
            </div>

            <div class="quantity">
                <button onclick="changeQuantity(${id}, -1)">-</button>
                ${cart[id]}
                <button onclick="changeQuantity(${id}, 1)">+</button>
                <button class="remove" onclick="removeItem(${id})">
                    Remove
                </button>
            </div>
        `;

        cartBox.appendChild(item);
    });

    const t = totals();

    document.getElementById("subtotal").textContent = money(t.subtotal);
    document.getElementById("delivery").textContent = money(t.delivery);
    document.getElementById("total").textContent = money(t.total);
}

// Checkout preview
document.getElementById("checkoutBtn").addEventListener("click", function() {
    if (Object.keys(cart).length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const t = totals();

    document.getElementById("orderDetails").innerHTML = `
        <p>Subtotal: ${money(t.subtotal)}</p>
        <p>Delivery: ${money(t.delivery)}</p>
        <h3>Total: ${money(t.total)}</h3>
    `;

    document.getElementById("checkoutDialog").showModal();
});

// Close dialog
document.getElementById("closeBtn").addEventListener("click", function() {
    document.getElementById("checkoutDialog").close();
});

// Start application
showProducts();
renderCart();
