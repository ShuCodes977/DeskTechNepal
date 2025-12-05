// Products Data
const products = [
    { name: "Skull Ghost Mousepad", price: 49.99, image: "img/img1.jpg" },
    { name: "Car Mousepad", price: 79.99, image: "img/img2.jpg" },
    { name: "Minimalist Leather Pad", price: 39.99, image: "img/img3.jpg" },
    { name: "Wireless Charging Pad", price: 59.99, image: "img/img4.jpg" },
    { name: "Monitor Stand Organizer", price: 89.99, image: "img/img1.jpg" },
    { name: "Premium Wrist Rest", price: 29.99, image: "img/img2.jpg" },
];


const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");
const sortDropdown = document.getElementById("sortDropdown");

let cart = [];
let total = 0;

// Render Products
function renderProducts(list) {
    productsGrid.innerHTML = list.map(p => `
        <div class="product-card">
            <div class="product-image">
    <img src="${p.image}" alt="${p.name}">
</div>

            <div class="product-info">
                <h3 class="product-name">${p.name}</h3>
                <div class="product-price">$${p.price.toFixed(2)}</div>
                <button class="add-to-cart" onclick="addToCart('${p.name}', ${p.price})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

renderProducts(products);

// Search functionality
searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(query));
    renderProducts(filtered);
});

// Sort functionality
sortDropdown.addEventListener("change", () => {
    let sorted = [...products];
    if(sortDropdown.value === "low") sorted.sort((a,b)=>a.price-b.price);
    else if(sortDropdown.value === "high") sorted.sort((a,b)=>b.price-a.price);
    renderProducts(sorted);
});

// Cart Functions
function toggleCart() {
    const panel = document.getElementById('cartPanel');
    panel.classList.toggle('active');
}

document.getElementById('cartIcon').addEventListener('click', toggleCart);

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    updateCart();
    
}
function removeFromCart(index) {
    total -= cart[index].price;  
    cart.splice(index, 1);      
    updateCart();               
}


function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    cartCount.textContent = cart.length;
    cartTotal.textContent = `$${total.toFixed(2)}`;

    if(cart.length === 0){
        cartItems.innerHTML = `<div class="empty-cart"><i class="fas fa-shopping-bag"></i><p>Your cart is empty</p></div>`;
    } else {
       cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
        <div class="cart-item-image">
            <i class="fas fa-cube"></i>
        </div>

        <div class="cart-item-details">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
        </div>

        <button class="remove-item" onclick="removeFromCart(${index})">
            <i class="fas fa-times"></i>
        </button>
    </div>
`).join('');

    }
}
