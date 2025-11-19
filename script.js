// Sample products
const products = [
    { id: 1, name: "Smart Watch", price: 59, img: "images/watch.jpg" },
    { id: 2, name: "Headphones", price: 30, img: "images/headphones.jpg" },
    { id: 3, name: "Shoes", price: 80, img: "images/shoes.jpg" },
    { id: 4, name: "Backpack", price: 40, img: "images/bag.jpg" }
];

let cart = [];

// Load products
const productList = document.getElementById("product-list");

products.forEach(prod => {
    const item = document.createElement("div");
    item.classList.add("product-card");
    item.innerHTML = `
        <img src="${prod.img}" alt="${prod.name}">
        <h3>${prod.name}</h3>
        <p>$${prod.price}</p>
        <button onclick="addToCart(${prod.id})">Add to Cart</button>
    `;
    productList.appendChild(item);
});

// Add to cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    document.getElementById("cart-count").innerText = cart.length;
    alert(product.name + " added to cart!");
}

// Cart modal
const modal = document.getElementById("cart-modal");
const cartBtn = document.getElementById("cart-btn");
const closeModal = document.getElementById("close-modal");
const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");

cartBtn.onclick = () => {
    modal.style.display = "block";
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - $${item.price}`;
        cartItems.appendChild(li);
        total += item.price;
    });

    totalPrice.textContent = total;
};

closeModal.onclick = () => modal.style.display = "none";

window.onclick = (e) => {
    if (e.target == modal) modal.style.display = "none";
};
