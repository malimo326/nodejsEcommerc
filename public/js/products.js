let currentPage = 1;

// Load products on page load
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
});

async function loadProducts() {
    try {
        const params = {
            page: currentPage,
            limit: 12
        };
        
        // Get category from URL
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('category');
        if (category) {
            params.category = category;
            document.getElementById('category-filter').value = category;
        }
        
        // Get search term
        const search = document.getElementById('search-input')?.value;
        if (search) params.search = search;
        
        const data = await productAPI.getAll(params);
        
        if (data.success) {
            displayProducts(data.products);
            displayPagination(data.pages, data.currentPage);
        }
    } catch (error) {
        console.error('Error loading products:', error);
        document.getElementById('products-grid').innerHTML = 
            '<p style="text-align: center; grid-column: 1 / -1;">Error loading products</p>';
    }
}

function displayProducts(products) {
    const grid = document.getElementById('products-grid');
    
    if (products.length === 0) {
        grid.innerHTML = '<p style="text-align: center; grid-column: 1 / -1;">No products found</p>';
        return;
    }
    
    grid.innerHTML = products.map(product => createProductCard(product)).join('');
}

function createProductCard(product) {
    const imageUrl = product.images && product.images.length > 0 
        ? `http://localhost:5000${product.images[0].url}` 
        : 'https://via.placeholder.com/300';
    
    return `
        <div class="product-card" onclick="showProductDetails('${product._id}')">
            <img src="${imageUrl}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description.substring(0, 60)}...</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                ${product.rating > 0 ? `<div class="product-rating">⭐ ${product.rating.toFixed(1)}</div>` : ''}
            </div>
        </div>
    `;
}

function displayPagination(totalPages, current) {
    const pagination = document.getElementById('pagination');
    currentPage = current;
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let html = '';
    
    if (current > 1) {
        html += `<button onclick="changePage(${current - 1})">Previous</button>`;
    }
    
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= current - 1 && i <= current + 1)) {
            html += `<button class="${i === current ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
        } else if (i === current - 2 || i === current + 2) {
            html += `<button disabled>...</button>`;
        }
    }
    
    if (current < totalPages) {
        html += `<button onclick="changePage(${current + 1})">Next</button>`;
    }
    
    pagination.innerHTML = html;
}

function changePage(page) {
    currentPage = page;
    loadProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

let searchTimeout;
function debounceSearch() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        currentPage = 1;
        loadProducts();
    }, 500);
}

async function showProductDetails(productId) {
    try {
        const data = await productAPI.getById(productId);
        
        if (data.success) {
            displayProductModal(data.product);
        }
    } catch (error) {
        console.error('Error loading product details:', error);
        alert('Error loading product details');
    }
}

function displayProductModal(product) {
    const modal = document.getElementById('product-modal');
    const images = product.images || [];
    const imageUrl = images.length > 0 ? `http://localhost:5000${images[0].url}` : 'https://via.placeholder.com/300';
    
    const sizesHtml = product.sizes.map(size => {
        const available = size.quantity > 0;
        return `
            <div class="size-option">
                <input type="radio" id="size-${size.size}" name="selected-size" value="${size.size}" ${!available ? 'disabled' : ''}>
                <label for="size-${size.size}">${size.size} ${!available ? '(Out of stock)' : ''}</label>
            </div>
        `;
    }).join('');
    
    document.getElementById('modal-body').innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
            <div>
                <img src="${imageUrl}" alt="${product.name}" style="width: 100%; border-radius: 10px;">
            </div>
            <div>
                <h2>${product.name}</h2>
                <p style="font-size: 1.3rem; color: #3498db; margin: 15px 0;">$${product.price.toFixed(2)}</p>
                <p style="margin-bottom: 20px;">${product.description}</p>
                
                ${product.brand ? `<p><strong>Brand:</strong> ${product.brand}</p>` : ''}
                ${product.color ? `<p><strong>Color:</strong> ${product.color}</p>` : ''}
                ${product.material ? `<p><strong>Material:</strong> ${product.material}</p>` : ''}
                
                <div style="margin: 30px 0;">
                    <h3>Select Size:</h3>
                    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px;">
                        ${sizesHtml}
                    </div>
                </div>
                
                <button class="btn-primary btn-large" onclick="addToCart('${product._id}', '${product.name}', ${product.price}, '${imageUrl}')">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

function closeModal() {
    document.getElementById('product-modal').style.display = 'none';
}

function addToCart(productId, name, price, image) {
    const selectedSize = document.querySelector('input[name="selected-size"]:checked');
    
    if (!selectedSize) {
        alert('Please select a size');
        return;
    }
    
    const size = selectedSize.value;
    
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    const existingItem = cart.find(item => item.productId === productId && item.size === size);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            productId,
            name,
            price,
            image,
            size,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    alert('Product added to cart!');
    closeModal();
}
