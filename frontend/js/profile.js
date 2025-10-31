// Profile JavaScript

// Load Profile Data
async function loadProfile() {
    try {
        const studentData = JSON.parse(localStorage.getItem('studentData'));
        
        if (!studentData) {
            window.location.href = 'login.html';
            return;
        }
        
        // Update profile information
        document.getElementById('profileName').textContent = studentData.name;
        document.getElementById('profileEmail').textContent = studentData.email;
        document.getElementById('studentLevel').textContent = getLevel(studentData.points);
        document.getElementById('studentRank').textContent = studentData.rank || '-';
        
        // Update stats
        document.getElementById('profilePoints').textContent = formatNumber(studentData.points);
        document.getElementById('profileBadges').textContent = studentData.badges.length;
        document.getElementById('profileStreak').textContent = Math.floor(Math.random() * 15) + 1; // Mock streak
        
        // Load all badges
        loadAllBadges(studentData.badges);
        
        // Load recent activity
        loadRecentActivity();
        
    } catch (error) {
        console.error('Error loading profile:', error);
        showNotification('Error loading profile data', 'error');
    }
}

// Load All Badges
function loadAllBadges(earnedBadges) {
    const allBadgesContainer = document.getElementById('allBadges');
    
    // Define all available badges
    const allBadges = [
        { name: 'First Steps', description: 'Welcome to GameLearn!', icon: 'fas fa-baby', color: 'text-success' },
        { name: 'Math Master', description: 'Completed 5 math lessons', icon: 'fas fa-calculator', color: 'text-primary' },
        { name: 'Science Explorer', description: 'Discovered the world of science', icon: 'fas fa-flask', color: 'text-info' },
        { name: 'Reading Champion', description: 'Mastered reading comprehension', icon: 'fas fa-book', color: 'text-purple' },
        { name: 'Quiz Ace', description: 'Scored 80%+ on 3 quizzes', icon: 'fas fa-trophy', color: 'text-warning' },
        { name: 'Perfect Score', description: 'Got 100% on a quiz', icon: 'fas fa-star', color: 'text-warning' },
        { name: 'Streak Master', description: '7-day learning streak', icon: 'fas fa-fire', color: 'text-danger' },
        { name: 'Top Student', description: 'Reached top 3 in leaderboard', icon: 'fas fa-crown', color: 'text-warning' },
        { name: 'Speed Learner', description: 'Completed lesson in under 2 minutes', icon: 'fas fa-bolt', color: 'text-info' },
        { name: 'Dedicated Learner', description: 'Completed 20 lessons', icon: 'fas fa-graduation-cap', color: 'text-success' }
    ];
    
    allBadgesContainer.innerHTML = '';
    
    allBadges.forEach(badge => {
        const isEarned = earnedBadges.includes(badge.name);
        const badgeElement = document.createElement('div');
        badgeElement.className = 'col-md-6 col-lg-4 mb-3';
        
        badgeElement.innerHTML = `
            <div class="badge-card rounded-3 p-3 h-100 ${isEarned ? 'badge-earned' : 'badge-locked'}">
                <div class="text-center">
                    <i class="${badge.icon} fa-2x ${badge.color} mb-2"></i>
                    <h6 class="fw-bold mb-1">${badge.name}</h6>
                    <small class="text-muted">${badge.description}</small>
                    ${isEarned ? 
                        '<div class="mt-2"><span class="badge bg-success">Earned</span></div>' : 
                        '<div class="mt-2"><span class="badge bg-secondary">Locked</span></div>'
                    }
                </div>
            </div>
        `;
        
        allBadgesContainer.appendChild(badgeElement);
    });
}

// Load Recent Activity
function loadRecentActivity() {
    const activities = [
        { type: 'points', text: 'Earned 75 points', detail: 'Science Quiz', time: '2 hours ago', icon: 'fas fa-star', color: 'text-warning' },
        { type: 'badge', text: 'New Badge Unlocked!', detail: 'Quiz Ace', time: '1 day ago', icon: 'fas fa-medal', color: 'text-success' },
        { type: 'lesson', text: 'Completed Lesson', detail: 'Math Basics', time: '2 days ago', icon: 'fas fa-book', color: 'text-primary' },
        { type: 'rank', text: 'Rank Improved!', detail: 'Now #5 on leaderboard', time: '3 days ago', icon: 'fas fa-arrow-up', color: 'text-info' },
        { type: 'streak', text: 'Learning Streak', detail: '5 days in a row!', time: '4 days ago', icon: 'fas fa-fire', color: 'text-danger' }
    ];
    
    const activityContainer = document.getElementById('recentActivity');
    activityContainer.innerHTML = '';
    
    activities.forEach(activity => {
        const activityElement = document.createElement('div');
        activityElement.className = 'activity-item d-flex align-items-center mb-3';
        
        activityElement.innerHTML = `
            <div class="activity-icon me-3">
                <i class="${activity.icon} ${activity.color}"></i>
            </div>
            <div>
                <p class="mb-0 fw-bold">${activity.text}</p>
                <small class="text-muted">${activity.detail} - ${activity.time}</small>
            </div>
        `;
        
        activityContainer.appendChild(activityElement);
    });
}

// Edit Profile Function
function editProfile() {
    const studentData = JSON.parse(localStorage.getItem('studentData'));
    
    Swal.fire({
        title: 'Edit Profile',
        html: `
            <div class="text-start">
                <div class="mb-3">
                    <label class="form-label">Name</label>
                    <input type="text" class="form-control" id="editName" value="${studentData.name}">
                </div>
                <div class="mb-3">
                    <label class="form-label">Email</label>
                    <input type="email" class="form-control" id="editEmail" value="${studentData.email}">
                </div>
            </div>
        `,
        showCancelButton: true,
        confirmButtonText: 'Save Changes',
        cancelButtonText: 'Cancel',
        confirmButtonColor: '#10b981',
        preConfirm: () => {
            const name = document.getElementById('editName').value;
            const email = document.getElementById('editEmail').value;
            
            if (!name || !email) {
                Swal.showValidationMessage('Please fill in all fields');
                return false;
            }
            
            return { name, email };
        }
    }).then((result) => {
        if (result.isConfirmed) {
            // Update student data
            studentData.name = result.value.name;
            studentData.email = result.value.email;
            localStorage.setItem('studentData', JSON.stringify(studentData));
            
            // Update display
            document.getElementById('profileName').textContent = studentData.name;
            document.getElementById('profileEmail').textContent = studentData.email;
            
            showNotification('Profile updated successfully!', 'success');
        }
    });
}

// Share Achievement Function
function shareAchievement() {
    const studentData = JSON.parse(localStorage.getItem('studentData'));
    const level = getLevel(studentData.points);
    
    const shareText = `🎉 I just reached Level ${level} on GameLearn with ${formatNumber(studentData.points)} points and ${studentData.badges.length} badges! Join me in this amazing learning journey! #GameLearn #Learning`;
    
    if (navigator.share) {
        navigator.share({
            title: 'My GameLearn Achievement',
            text: shareText,
            url: window.location.origin
        });
    } else {
        // Fallback - copy to clipboard
        navigator.clipboard.writeText(shareText).then(() => {
            showNotification('Achievement copied to clipboard!', 'success');
        });
    }
}

// Add Interactive Features
function addInteractiveFeatures() {
    // Add edit profile button
    const profileHeader = document.querySelector('.profile-header');
    if (profileHeader) {
        const editBtn = document.createElement('button');
        editBtn.className = 'btn btn-outline-light btn-sm mt-3 me-2';
        editBtn.innerHTML = '<i class="fas fa-edit me-1"></i>Edit Profile';
        editBtn.onclick = editProfile;
        profileHeader.appendChild(editBtn);
        
        const shareBtn = document.createElement('button');
        shareBtn.className = 'btn btn-outline-light btn-sm mt-3';
        shareBtn.innerHTML = '<i class="fas fa-share me-1"></i>Share';
        shareBtn.onclick = shareAchievement;
        profileHeader.appendChild(shareBtn);
    }
    
    // Add click effects to stat cards
    const statCards = document.querySelectorAll('.card');
    statCards.forEach(card => {
        card.addEventListener('click', function() {
            this.classList.add('pulse');
            setTimeout(() => {
                this.classList.remove('pulse');
            }, 1000);
        });
    });
    
    // Add hover effects to badges
    const badgeCards = document.querySelectorAll('.badge-card');
    badgeCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (this.classList.contains('badge-earned')) {
                this.style.transform = 'scale(1.05)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Progress Tracking
function showProgressInsights() {
    const studentData = JSON.parse(localStorage.getItem('studentData'));
    const level = getLevel(studentData.points);
    const nextLevelPoints = level * 100;
    const pointsToNext = nextLevelPoints - studentData.points;
    
    setTimeout(() => {
        if (pointsToNext <= 50) {
            showNotification(`You're only ${pointsToNext} points away from Level ${level + 1}! 🚀`, 'info');
        }
    }, 3000);
}

// Initialize Profile Page
document.addEventListener('DOMContentLoaded', function() {
    loadProfile();
    addInteractiveFeatures();
    showProgressInsights();
    
    // Add animations
    const cards = document.querySelectorAll('.card, .badge-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('fade-in-up');
        }, index * 50);
    });
});