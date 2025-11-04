// Load orders on page load
document.addEventListener('DOMContentLoaded', () => {
    loadOrders();
});

async function loadOrders() {
    try {
        const data = await orderAPI.getAll();
        
        if (data.success) {
            displayOrders(data.orders);
        }
    } catch (error) {
        console.error('Error loading orders:', error);
        if (error.message.includes('authorization')) {
            alert('Please login to view orders');
            window.location.href = 'login.html';
        }
    }
}

function displayOrders(orders) {
    const container = document.getElementById('orders-list');
    
    if (orders.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 40px;">No orders found</p>';
        return;
    }
    
    container.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div>
                    <strong>Order #${order._id.slice(-6)}</strong>
                    <p style="margin-top: 5px; color: #7f8c8d;">Placed on ${new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                    <span class="status-badge ${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span>
                </div>
            </div>
            
            <div class="order-items">
                ${order.orderItems.map(item => `
                    <div class="order-item">
                        <img src="http://localhost:5000${item.image}" alt="${item.name}" class="order-item-image">
                        <div>
                            <h4>${item.name}</h4>
                            <p>Size: ${item.size} | Qty: ${item.quantity}</p>
                            <p>Price: $${item.price.toFixed(2)}</p>
                        </div>
                        <div style="font-weight: bold;">
                            $${(item.price * item.quantity).toFixed(2)}
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <div style="display: flex; justify-content: space-between; margin-top: 20px; padding-top: 20px; border-top: 1px solid #eee;">
                <div>
                    <p><strong>Total:</strong> $${order.totalPrice.toFixed(2)}</p>
                </div>
                <div style="text-align: right;">
                    <p style="margin-bottom: 5px;"><strong>Shipping Address:</strong></p>
                    <p>${order.shippingAddress.street}<br>
                    ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zipCode}</p>
                </div>
            </div>
        </div>
    `).join('');
}
