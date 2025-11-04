// Check if user is logged in on page load
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    updateCartCount();
});

function checkAuth() {
    const token = localStorage.getItem('token');
    const authLinks = document.getElementById('auth-links');
    const userMenu = document.getElementById('user-menu');
    const userName = document.getElementById('user-name');
    
    if (token) {
        // Fetch user data
        authAPI.getMe()
            .then(data => {
                if (data.success) {
                    authLinks.style.display = 'none';
                    userMenu.style.display = 'flex';
                    userName.textContent = `Hello, ${data.user.name}`;
                    
                    // Show admin link if user is admin
                    const adminLink = document.getElementById('admin-link');
                    if (data.user.isAdmin && adminLink) {
                        adminLink.style.display = 'inline';
                    }
                }
            })
            .catch(error => {
                console.error('Error fetching user:', error);
                logout();
            });
    } else {
        authLinks.style.display = 'block';
        if (userMenu) userMenu.style.display = 'none';
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    window.location.href = 'index.html';
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const cartCountElements = document.querySelectorAll('#cart-count');
    cartCountElements.forEach(el => {
        el.textContent = cart.length;
    });
}
