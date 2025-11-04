async function handleRegister(e) {
    e.preventDefault();
    const errorDiv = document.getElementById('error-message');
    errorDiv.textContent = '';
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    
    if (password !== confirmPassword) {
        errorDiv.textContent = 'Passwords do not match';
        return;
    }
    
    try {
        const data = await authAPI.register({ name, email, password });
        
        if (data.success) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            window.location.href = 'index.html';
        }
    } catch (error) {
        errorDiv.textContent = error.message || 'Registration failed';
    }
}
