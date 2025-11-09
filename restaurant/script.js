let cart = [];
let total = 0;

function addToCart(itemName, price) {
    cart.push({ name: itemName, price: price });
    updateCart();
    showNotification(`${itemName} lagt til i handlekurv!`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const totalPrice = document.getElementById('total-price');
    const orderTotal = document.getElementById('order-total');
    
    cartItems.innerHTML = '';
    
    total = cart.reduce((sum, item) => sum + item.price, 0);
    
    totalPrice.textContent = total;
    orderTotal.textContent = total;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Handlekurven er tom</p>';
    } else {
        cart.forEach((item, index) => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div>
                    <strong>${item.name}</strong>
                    <br><small>${item.price} kr</small>
                </div>
                <button class="remove-item" onclick="removeFromCart(${index})">×</button>
            `;
            cartItems.appendChild(cartItem);
        });
    }
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        z-index: 1000;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Handle form submission
document.getElementById('order-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (cart.length === 0) {
        alert('Legg til noen varer i handlekurven før du bestiller!');
        return;
    }
    
    const formData = new FormData(this);
    const name = this.querySelector('input[type="text"]').value;
    const phone = this.querySelector('input[type="tel"]').value;
    
    // Show order confirmation
    const orderDetails = cart.map(item => `• ${item.name} - ${item.price} kr`).join('\n');
    
    alert(`Takk for bestillingen, ${name}!\n\nBestilling:\n${orderDetails}\n\nTotal: ${total} kr\n\nVi forbereder maten din nå! 📞`);
    
    // Reset cart and form
    cart = [];
    updateCart();
    this.reset();
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});