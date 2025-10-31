// Dashboard JavaScript

// Load Dashboard Data
async function loadDashboard() {
    try {
        const studentData = JSON.parse(localStorage.getItem('studentData'));
        
        if (!studentData) {
            window.location.href = 'login.html';
            return;
        }
        
        // Update student name
        document.getElementById('studentName').textContent = studentData.name;
        
        // Update stats
        document.getElementById('totalPoints').textContent = formatNumber(studentData.points);
        document.getElementById('totalBadges').textContent = studentData.badges.length;
        document.getElementById('leaderboardRank').textContent = studentData.rank || '-';
        
        // Load recent badges
        loadRecentBadges(studentData.badges);
        
        // Simulate loading leaderboard data
        await simulateDelay(500);
        
    } catch (error) {
        console.error('Error loading dashboard:', error);
        showNotification('Error loading dashboard data', 'error');
    }
}

// Load Recent Badges
function loadRecentBadges(badges) {
    const recentBadgesContainer = document.getElementById('recentBadges');
    
    if (badges.length === 0) {
        recentBadgesContainer.innerHTML = `
            <div class="col-12 text-center text-muted">
                <i class="fas fa-medal fa-3x mb-3 opacity-50"></i>
                <p>No badges earned yet. Complete lessons to earn your first badge!</p>
            </div>
        `;
        return;
    }
    
    // Show last 3 badges
    const recentBadges = badges.slice(-3);
    recentBadgesContainer.innerHTML = '';
    
    recentBadges.forEach(badge => {
        const badgeElement = document.createElement('div');
        badgeElement.className = 'col-md-4';
        badgeElement.innerHTML = `
            <div class="badge-card rounded-3 p-3 h-100">
                <i class="${getBadgeIcon(badge)} fa-2x text-warning mb-2"></i>
                <h6 class="fw-bold mb-0">${badge}</h6>
                <small class="text-muted">Recently earned</small>
            </div>
        `;
        recentBadgesContainer.appendChild(badgeElement);
    });
}

// Simulate real-time updates
function startRealTimeUpdates() {
    // Simulate periodic updates every 30 seconds
    setInterval(async () => {
        const studentData = JSON.parse(localStorage.getItem('studentData'));
        if (studentData) {
            // Randomly add points (simulation)
            if (Math.random() > 0.7) {
                const bonusPoints = Math.floor(Math.random() * 20) + 5;
                studentData.points += bonusPoints;
                localStorage.setItem('studentData', JSON.stringify(studentData));
                
                // Update display
                document.getElementById('totalPoints').textContent = formatNumber(studentData.points);
                
                // Show notification
                showNotification(`+${bonusPoints} bonus points for staying active!`, 'success');
            }
        }
    }, 30000);
}

// Add interactive elements
function addInteractiveElements() {
    // Add click effects to stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('click', function() {
            this.classList.add('pulse');
            setTimeout(() => {
                this.classList.remove('pulse');
            }, 1000);
        });
    });
    
    // Add progress bar animations
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
}

// Quick Actions
function quickCompleteLesson() {
    Swal.fire({
        title: 'Quick Lesson',
        text: 'Complete a quick 2-minute lesson?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Yes, let\'s go!',
        cancelButtonText: 'Maybe later',
        confirmButtonColor: '#10b981'
    }).then((result) => {
        if (result.isConfirmed) {
            simulateQuickLesson();
        }
    });
}

async function simulateQuickLesson() {
    showLoading(true);
    await simulateDelay(2000);
    showLoading(false);
    
    const points = Math.floor(Math.random() * 30) + 20;
    const studentData = JSON.parse(localStorage.getItem('studentData'));
    studentData.points += points;
    localStorage.setItem('studentData', JSON.stringify(studentData));
    
    // Update display
    document.getElementById('totalPoints').textContent = formatNumber(studentData.points);
    
    showPointsEarned(points);
}

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
    loadDashboard();
    addInteractiveElements();
    startRealTimeUpdates();
    
    // Add quick action button
    setTimeout(() => {
        const welcomeCard = document.querySelector('.welcome-card');
        if (welcomeCard) {
            const quickActionBtn = document.createElement('button');
            quickActionBtn.className = 'btn btn-warning btn-sm rounded-pill mt-2';
            quickActionBtn.innerHTML = '<i class="fas fa-bolt me-1"></i>Quick Lesson';
            quickActionBtn.onclick = quickCompleteLesson;
            welcomeCard.appendChild(quickActionBtn);
        }
    }, 2000);
});