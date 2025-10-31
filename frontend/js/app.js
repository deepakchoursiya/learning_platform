// Main App Configuration and Utilities
const API_BASE_URL = 'http://localhost:3000/api';

// API Helper Functions
async function apiCall(endpoint, method = 'GET', data = null) {
    const token = localStorage.getItem('authToken');
    const config = {
        method,
        headers: {
            'Content-Type': 'application/json',
        }
    };

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    if (data) {
        config.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
        const result = await response.json();
        
        if (!response.ok) {
            throw new Error(result.message || 'API call failed');
        }
        
        return result;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Authentication Check
function checkAuth() {
    return true; // Disable auth check temporarily
}

// Logout Function
function logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('studentData');
    showNotification('Logged out successfully!', 'success');
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1000);
}

// Notification System using SweetAlert2
function showNotification(message, type = 'success', title = '') {
    const config = {
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        icon: type,
        title: title || message,
    };

    if (type === 'success') {
        config.background = '#10b981';
        config.color = 'white';
    } else if (type === 'error') {
        config.background = '#ef4444';
        config.color = 'white';
    } else if (type === 'warning') {
        config.background = '#f59e0b';
        config.color = 'white';
    }

    Swal.fire(config);
}

// Points and Badge Notification
function showPointsEarned(points, badge = null) {
    let html = `<div class="text-center">
        <i class="fas fa-star fa-3x text-warning mb-3"></i>
        <h3>+${points} Points Earned!</h3>`;
    
    if (badge) {
        html += `<div class="mt-3">
            <i class="fas fa-medal fa-2x text-success"></i>
            <p class="mt-2">New Badge Unlocked: <strong>${badge}</strong></p>
        </div>`;
    }
    
    html += '</div>';

    Swal.fire({
        html: html,
        showConfirmButton: true,
        confirmButtonText: 'Awesome!',
        confirmButtonColor: '#10b981',
        background: '#f8fafc',
        customClass: {
            popup: 'rounded-4'
        }
    });
}

// Loading Spinner
function showLoading(show = true) {
    if (show) {
        Swal.fire({
            html: '<div class="spinner-border text-primary spinner-border-custom" role="status"></div>',
            showConfirmButton: false,
            allowOutsideClick: false,
            background: 'transparent',
            backdrop: 'rgba(0,0,0,0.4)'
        });
    } else {
        Swal.close();
    }
}

// Format Numbers
function formatNumber(num) {
    return new Intl.NumberFormat().format(num);
}

// Get Badge Icon
function getBadgeIcon(badgeName) {
    const badges = {
        'First Steps': 'fas fa-baby',
        'Math Master': 'fas fa-calculator',
        'Science Explorer': 'fas fa-flask',
        'Reading Champion': 'fas fa-book',
        'Quiz Ace': 'fas fa-trophy',
        'Streak Master': 'fas fa-fire',
        'Top Student': 'fas fa-crown',
        'Perfect Score': 'fas fa-star',
        'Speed Learner': 'fas fa-bolt',
        'Dedicated Learner': 'fas fa-graduation-cap'
    };
    
    return badges[badgeName] || 'fas fa-medal';
}

// Get Level from Points
function getLevel(points) {
    return Math.floor(points / 100) + 1;
}

// Get Progress to Next Level
function getLevelProgress(points) {
    const currentLevelPoints = (getLevel(points) - 1) * 100;
    const nextLevelPoints = getLevel(points) * 100;
    const progress = ((points - currentLevelPoints) / (nextLevelPoints - currentLevelPoints)) * 100;
    return Math.min(progress, 100);
}

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    // Remove auth check to prevent refresh loops
    
    // Add loading animation to cards
    const cards = document.querySelectorAll('.card, .stat-card, .lesson-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('fade-in-up');
        }, index * 100);
    });
    
    // Add hover effects to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Error Handler
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
    showNotification('Something went wrong. Please try again.', 'error');
});

// Utility function to simulate API delays for demo
function simulateDelay(ms = 1000) {
    return new Promise(resolve => setTimeout(resolve, ms));
}