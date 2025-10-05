const products = [
    { id: 1, name: 'Hoodie Essential', price: 45, image: 'https://acdn-us.mitiendanube.com/stores/005/246/214/products/17-f2e1420f78665d51f917571826086592-480-0.webp', sizes: 'S/M/L/XL' },
    { id: 2, name: 'Pantalón Jogger', price: 38, image: 'https://acdn-us.mitiendanube.com/stores/005/246/214/products/16-6f775c44520bae112a17571828476532-480-0.png', sizes: 'M/L/XL' },
    { id: 3, name: 'Camiseta Graphic', price: 25, image: 'https://acdn-us.mitiendanube.com/stores/005/246/214/products/img_0374-ac52830ef1e4c18e4017338658532753-480-0.webp', sizes: 'S/M/L' },
    { id: 4, name: 'Jacket Denim', price: 60, image: 'https://acdn-us.mitiendanube.com/stores/005/246/214/products/img_0382-24c1769755d92de48c17362619481758-480-0.webp', sizes: 'M/L' },
];

let cart = [];

function renderProducts() {
    const productsSection = document.querySelector('.products');
    productsSection.innerHTML = products.map(product => `
        <div class="product">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="price">$${product.price}</p>
                <p class="sizes">Tallas: ${product.sizes}</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Agregar al carrito</button>
            </div>
        </div>
    `).join('');
}

function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const totalEl = document.getElementById('total');
    const whatsappLink = document.getElementById('whatsapp-link');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p>El carrito está vacío.</p>';
        totalEl.textContent = 'Total: $0';
        whatsappLink.style.display = 'none';
        return;
    }

    let total = 0;
    let message = 'Hola! Quiero pedir los siguientes productos:\n';

    cartItems.innerHTML = cart.map((item, index) => {
        total += item.price;
        message += `- ${item.name} ($${item.price})\n`;
        return `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>$${item.price}</p>
            </div>
            <button class="remove-item" onclick="removeFromCart(${index})">&times;</button>
        </div>
        `;
    }).join('');

    totalEl.textContent = `Total: $${total}`;
    whatsappLink.href = `https://api.whatsapp.com/send?phone=5493764714616&text=${encodeURIComponent(message)}`;
    whatsappLink.style.display = 'block';
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    renderCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    renderCart();
}

function toggleCart() {
    document.getElementById('cart').classList.toggle('open');
}

function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
}

window.onload = () => {
    renderProducts();
    renderCart();
    setTimeout(() => {
        document.getElementById('loader').style.display = 'none';
    }, 2500);
};
