// Load featured products
async function loadFeaturedProducts() {
    try {
        const data = await productAPI.getAll({ featured: true, limit: 8 });
        
        if (data.success && data.products.length > 0) {
            const grid = document.getElementById('featured-products');
            grid.innerHTML = data.products.map(product => createProductCard(product)).join('');
        } else {
            document.getElementById('featured-products').innerHTML = 
                '<p style="text-align: center; grid-column: 1 / -1;">No featured products available</p>';
        }
    } catch (error) {
        console.error('Error loading featured products:', error);
    }
}

function filterByCategory(category) {
    window.location.href = `products.html?category=${category}`;
}

// Call on page load
document.addEventListener('DOMContentLoaded', loadFeaturedProducts);
