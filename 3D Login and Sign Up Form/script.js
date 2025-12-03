// Get form elements
const regLogCheckbox = document.getElementById('reg-log');
const loginForm = document.querySelector('.card-front .section');
const signupForm = document.querySelector('.card-back .section');
const loginSubmitBtn = document.querySelector('.card-front .btn');
const signupSubmitBtn = document.querySelector('.card-back .btn');

// Login form submission
loginSubmitBtn.addEventListener('click', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('logemail').value.trim();
    const password = document.getElementById('logpass').value.trim();
    
    // Validation
    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    if (!isValidEmail(email)) {
        alert('Please enter a valid email');
        return;
    }
    
    if (password.length < 8) {
        alert('Password must be at least 8 characters');
        return;
    }
    
    // Show loading state
    loginSubmitBtn.textContent = 'Logging in...';
    loginSubmitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        loginSubmitBtn.textContent = 'submit';
        loginSubmitBtn.disabled = false;
        alert('Login successful!');
        // Redirect or handle success
    }, 1500);
});

// Sign up form submission
signupSubmitBtn.addEventListener('click', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('logname').value.trim();
    const email = document.querySelectorAll('[name="logemail"]')[1].value.trim();
    const password = document.querySelectorAll('[name="logpass"]')[1].value.trim();
    
    // Validation
    if (!name || !email || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    if (name.length < 3) {
        alert('Name must be at least 3 characters');
        return;
    }
    
    if (!isValidEmail(email)) {
        alert('Please enter a valid email');
        return;
    }
    
    if (password.length < 8) {
        alert('Password must be at least 8 characters');
        return;
    }
    
    // Show loading state
    signupSubmitBtn.textContent = 'Signing up...';
    signupSubmitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        signupSubmitBtn.textContent = 'submit';
        signupSubmitBtn.disabled = false;
        alert('Account created successfully!');
        // Redirect or handle success
    }, 1500);
});

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Optional: Reset forms when toggling between login/signup
regLogCheckbox.addEventListener('change', function() {
    loginForm.reset();
    signupForm.reset();
});