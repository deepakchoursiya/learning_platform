// Authentication JavaScript

// Login Form Handler
document.getElementById('loginForm')?.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    showLoading(true);
    
    try {
        // Simulate API call
        await simulateDelay(1500);
        
        // Mock successful login
        const mockResponse = {
            token: 'mock-jwt-token-' + Date.now(),
            student: {
                id: 1,
                name: 'John Doe',
                email: email,
                points: 1250,
                badges: ['First Steps', 'Math Master', 'Quiz Ace'],
                level: 13,
                rank: 5
            }
        };
        
        // Store auth data
        localStorage.setItem('authToken', mockResponse.token);
        localStorage.setItem('studentData', JSON.stringify(mockResponse.student));
        
        showLoading(false);
        showNotification('Welcome back! 🎉', 'success');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
        
    } catch (error) {
        showLoading(false);
        showNotification('Invalid credentials. Please try again.', 'error');
    }
});

// Signup Form Handler
document.getElementById('signupForm')?.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if (!name || !email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        return;
    }
    
    showLoading(true);
    
    try {
        // Simulate API call
        await simulateDelay(2000);
        
        // Mock successful registration
        const mockResponse = {
            token: 'mock-jwt-token-' + Date.now(),
            student: {
                id: Date.now(),
                name: name,
                email: email,
                points: 0,
                badges: ['First Steps'],
                level: 1,
                rank: null
            }
        };
        
        // Store auth data
        localStorage.setItem('authToken', mockResponse.token);
        localStorage.setItem('studentData', JSON.stringify(mockResponse.student));
        
        showLoading(false);
        
        // Show welcome message with badge
        Swal.fire({
            html: `
                <div class="text-center">
                    <i class="fas fa-graduation-cap fa-4x text-primary mb-3"></i>
                    <h2>Welcome to GameLearn!</h2>
                    <p class="lead">Your learning journey begins now!</p>
                    <div class="mt-3">
                        <i class="fas fa-medal fa-2x text-success"></i>
                        <p class="mt-2">You earned your first badge: <strong>First Steps</strong></p>
                    </div>
                </div>
            `,
            showConfirmButton: true,
            confirmButtonText: 'Start Learning!',
            confirmButtonColor: '#10b981',
            background: '#f8fafc',
            customClass: {
                popup: 'rounded-4'
            }
        }).then(() => {
            window.location.href = 'index.html';
        });
        
    } catch (error) {
        showLoading(false);
        showNotification('Registration failed. Please try again.', 'error');
    }
});

// Demo Login Buttons (for testing)
function addDemoButtons() {
    const loginCard = document.querySelector('.auth-card');
    if (loginCard && window.location.pathname.includes('login.html')) {
        const demoSection = document.createElement('div');
        demoSection.className = 'text-center mt-3 pt-3 border-top';
        demoSection.innerHTML = `
            <p class="text-muted mb-2">Demo Accounts:</p>
            <button type="button" class="btn btn-outline-primary btn-sm me-2" onclick="demoLogin('student')">
                Student Demo
            </button>
            <button type="button" class="btn btn-outline-success btn-sm" onclick="demoLogin('topstudent')">
                Top Student Demo
            </button>
        `;
        loginCard.appendChild(demoSection);
    }
}

// Demo Login Function
function demoLogin(type) {
    const demoAccounts = {
        student: {
            email: 'student@demo.com',
            name: 'Demo Student',
            points: 750,
            badges: ['First Steps', 'Math Master'],
            level: 8,
            rank: 15
        },
        topstudent: {
            email: 'top@demo.com',
            name: 'Top Student',
            points: 2500,
            badges: ['First Steps', 'Math Master', 'Science Explorer', 'Quiz Ace', 'Top Student'],
            level: 25,
            rank: 1
        }
    };
    
    const account = demoAccounts[type];
    document.getElementById('email').value = account.email;
    document.getElementById('password').value = 'demo123';
    
    // Auto-submit after a short delay
    setTimeout(() => {
        document.getElementById('loginForm').dispatchEvent(new Event('submit'));
    }, 500);
}

// Initialize demo buttons when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Only add demo buttons, don't check auth here
    addDemoButtons();
});