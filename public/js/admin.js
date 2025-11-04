let currentEditingProduct = null;

// Load on page load
document.addEventListener('DOMContentLoaded', () => {
    loadAdminProducts();
    loadAdminOrders();
});

function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(`${tabName}-tab`).classList.add('active');
    event.target.classList.add('active');
}

async function loadAdminProducts() {
    try {
        const data = await productAPI.getAll({ limit: 100 });
        
        if (data.success) {
            displayAdminProducts(data.products);
        }
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

function displayAdminProducts(products) {
    const grid = document.getElementById('admin-products');
    
    grid.innerHTML = products.map(product => {
        const imageUrl = product.images && product.images.length > 0 
            ? `http://localhost:5000${product.images[0].url}` 
            : 'https://via.placeholder.com/300';
        
        return `
            <div class="product-card">
                <img src="${imageUrl}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>$${product.price.toFixed(2)} | ${product.category}</p>
                    <div style="margin-top: 15px;">
                        <button class="btn-primary" onclick="editProduct('${product._id}')" style="margin-right: 10px;">
                            Edit
                        </button>
                        <button onclick="deleteProduct('${product._id}')" style="background: #e74c3c; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer;">
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

async function loadAdminOrders() {
    try {
        const data = await orderAPI.getAll();
        
        if (data.success) {
            displayAdminOrders(data.orders);
        }
    } catch (error) {
        console.error('Error loading orders:', error);
    }
}

function displayAdminOrders(orders) {
    const container = document.getElementById('admin-orders');
    
    container.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div>
                    <strong>Order #${order._id.slice(-6)}</strong>
                    <p style="margin-top: 5px; color: #7f8c8d;">
                        Customer: ${order.user.name || 'Guest'} | ${new Date(order.createdAt).toLocaleDateString()}
                    </p>
                </div>
                <div>
                    <select onchange="updateOrderStatus('${order._id}', this.value)" 
                            style="padding: 8px; border-radius: 5px;">
                        <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
                        <option value="shipped" ${order.status === 'shipped' ? 'selected' : ''}>Shipped</option>
                        <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>Delivered</option>
                        <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                    </select>
                </div>
            </div>
            <div class="order-items">
                ${order.orderItems.map(item => `
                    <div class="order-item">
                        <img src="http://localhost:5000${item.image}" alt="${item.name}" class="order-item-image">
                        <div>
                            <h4>${item.name}</h4>
                            <p>Size: ${item.size} | Qty: ${item.quantity}</p>
                        </div>
                        <div>$${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                `).join('')}
            </div>
            <div style="text-align: right; margin-top: 15px;">
                <strong>Total: $${order.totalPrice.toFixed(2)}</strong>
            </div>
        </div>
    `).join('');
}

async function updateOrderStatus(orderId, status) {
    try {
        await orderAPI.updateStatus(orderId, status);
        alert('Order status updated successfully');
        loadAdminOrders();
    } catch (error) {
        alert('Error updating order status');
    }
}

function showProductModal() {
    currentEditingProduct = null;
    document.getElementById('modal-title').textContent = 'Add Product';
    document.getElementById('product-form').reset();
    document.getElementById('product-modal').style.display = 'block';
}

function closeProductModal() {
    document.getElementById('product-modal').style.display = 'none';
    currentEditingProduct = null;
}

async function editProduct(productId) {
    try {
        const data = await productAPI.getById(productId);
        
        if (data.success) {
            currentEditingProduct = data.product;
            document.getElementById('modal-title').textContent = 'Edit Product';
            
            document.getElementById('prod-name').value = data.product.name;
            document.getElementById('prod-description').value = data.product.description;
            document.getElementById('prod-price').value = data.product.price;
            document.getElementById('prod-category').value = data.product.category;
            document.getElementById('prod-brand').value = data.product.brand || '';
            document.getElementById('prod-color').value = data.product.color || '';
            document.getElementById('prod-material').value = data.product.material || '';
            document.getElementById('prod-featured').checked = data.product.featured || false;
            
            const sizesStr = data.product.sizes.map(s => `${s.size}:${s.quantity}`).join(',');
            document.getElementById('prod-sizes').value = sizesStr;
            
            document.getElementById('product-modal').style.display = 'block';
        }
    } catch (error) {
        alert('Error loading product');
    }
}

async function deleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) {
        return;
    }
    
    try {
        await productAPI.delete(productId);
        alert('Product deleted successfully');
        loadAdminProducts();
    } catch (error) {
        alert('Error deleting product');
    }
}

async function handleProductSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('prod-name').value,
        description: document.getElementById('prod-description').value,
        price: parseFloat(document.getElementById('prod-price').value),
        category: document.getElementById('prod-category').value,
        brand: document.getElementById('prod-brand').value,
        color: document.getElementById('prod-color').value,
        material: document.getElementById('prod-material').value,
        featured: document.getElementById('prod-featured').checked,
        sizes: parseSizes(document.getElementById('prod-sizes').value),
        images: document.getElementById('prod-images').files
    };
    
    try {
        if (currentEditingProduct) {
            await productAPI.update(currentEditingProduct._id, formData);
            alert('Product updated successfully');
        } else {
            await productAPI.create(formData);
            alert('Product created successfully');
        }
        
        closeProductModal();
        loadAdminProducts();
    } catch (error) {
        alert('Error saving product: ' + error.message);
    }
}

function parseSizes(sizesStr) {
    return sizesStr.split(',').map(sizeData => {
        const [size, quantity] = sizeData.trim().split(':');
        return { size: size.trim(), quantity: parseInt(quantity) || 0 };
    });
}
