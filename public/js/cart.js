// Load cart on page load
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
});

function loadCart() {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    if (cart.length === 0) {
        document.getElementById('cart-items').innerHTML = 
            '<p style="text-align: center; padding: 40px;">Your cart is empty</p>';
        updateSummary(cart);
        return;
    }
    
    document.getElementById('cart-items').innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p><strong>Size:</strong> ${item.size}</p>
                <p><strong>Price:</strong> $${item.price.toFixed(2)}</p>
                <div class="cart-item-controls">
                    <button onclick="updateQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${index}, 1)">+</button>
                    <button onclick="removeItem(${index})" style="margin-left: 20px; background: #e74c3c;">
                        Remove
                    </button>
                </div>
            </div>
            <div style="font-size: 1.2rem; font-weight: bold; color: #3498db;">
                $${(item.price * item.quantity).toFixed(2)}
            </div>
        </div>
    `).join('');
    
    updateSummary(cart);
}

function updateQuantity(index, change) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart[index].quantity += change;
    
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    updateCartCount();
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    updateCartCount();
}

function updateSummary(cart) {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax + 10; // $10 shipping
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

async function proceedToCheckout() {
    const token = localStorage.getItem('token');
    
    if (!token) {
        alert('Please login to checkout');
        window.location.href = 'login.html';
        return;
    }
    
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }
    
    // Get shipping address from user profile or prompt
    try {
        const userData = await authAPI.getMe();
        const user = userData.user;
        
        if (!user.address.street) {
            alert('Please update your shipping address in your profile');
            return;
        }
        
        // Create order
        const orderData = {
            orderItems: cart.map(item => ({
                product: item.productId,
                name: item.name,
                image: item.image,
                price: item.price,
                size: item.size,
                quantity: item.quantity
            })),
            shippingAddress: user.address,
            paymentMethod: 'card'
        };
        
        await orderAPI.create(orderData);
        
        // Clear cart
        localStorage.removeItem('cart');
        updateCartCount();
        
        alert('Order placed successfully!');
        window.location.href = 'orders.html';
    } catch (error) {
        console.error('Error creating order:', error);
        alert('Error placing order: ' + error.message);
    }
}
