async function handleLogin(e) {
    e.preventDefault();
    const errorDiv = document.getElementById('error-message');
    errorDiv.textContent = '';
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
        const data = await authAPI.login({ email, password });
        
        if (data.success) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            
            if (data.user.isAdmin) {
                window.location.href = 'admin.html';
            } else {
                window.location.href = 'index.html';
            }
        }
    } catch (error) {
        errorDiv.textContent = error.message || 'Login failed';
    }
}
