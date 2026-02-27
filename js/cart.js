// Cart state
let cart = JSON.parse(localStorage.getItem('eshopping_cart')) || [];

function saveCart() {
    localStorage.setItem('eshopping_cart', JSON.stringify(cart));
}

function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }
    saveCart();
    updateCartBadge();
    showSnackbar(`${product.name} added to cart`, 'View Cart', () => { window.location.href = 'cart.html'; });
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartBadge();
}

function updateQuantity(productId, quantity) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    if (quantity <= 0) { removeFromCart(productId); return; }
    item.quantity = quantity;
    saveCart();
    updateCartBadge();
}

function getCartTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function getCartCount() {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function clearCart() {
    cart = [];
    saveCart();
    updateCartBadge();
}

function updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    if (badge) {
        const count = getCartCount();
        badge.textContent = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
    }
}

// Material Snackbar
function showSnackbar(message, actionLabel, actionFn) {
    const existing = document.querySelector('.snackbar');
    if (existing) existing.remove();

    const sb = document.createElement('div');
    sb.className = 'snackbar';
    sb.innerHTML = `
    <span style="flex:1">${message}</span>
    ${actionLabel ? `<button class="snackbar-action" id="sb-action">${actionLabel}</button>` : ''}
  `;
    document.body.appendChild(sb);

    if (actionLabel && actionFn) {
        sb.querySelector('#sb-action').addEventListener('click', actionFn);
    }

    requestAnimationFrame(() => sb.classList.add('show'));

    setTimeout(() => {
        sb.classList.remove('show');
        setTimeout(() => sb.remove(), 300);
    }, 3000);
}
