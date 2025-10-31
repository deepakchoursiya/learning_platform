// Leaderboard JavaScript

// Mock leaderboard data
const mockLeaderboardData = [
    { id: 1, name: 'Alice Johnson', points: 2850, badges: 12, level: 29, avatar: 'fas fa-crown' },
    { id: 2, name: 'Bob Smith', points: 2720, badges: 11, level: 28, avatar: 'fas fa-medal' },
    { id: 3, name: 'Carol Davis', points: 2650, badges: 10, level: 27, avatar: 'fas fa-trophy' },
    { id: 4, name: 'David Wilson', points: 2400, badges: 9, level: 24, avatar: 'fas fa-star' },
    { id: 5, name: 'Emma Brown', points: 2200, badges: 8, level: 22, avatar: 'fas fa-gem' },
    { id: 6, name: 'Frank Miller', points: 2100, badges: 8, level: 21, avatar: 'fas fa-fire' },
    { id: 7, name: 'Grace Lee', points: 1950, badges: 7, level: 20, avatar: 'fas fa-bolt' },
    { id: 8, name: 'Henry Taylor', points: 1800, badges: 7, level: 18, avatar: 'fas fa-rocket' },
    { id: 9, name: 'Ivy Chen', points: 1650, badges: 6, level: 17, avatar: 'fas fa-heart' },
    { id: 10, name: 'Jack Anderson', points: 1500, badges: 6, level: 15, avatar: 'fas fa-thumbs-up' }
];

// Load Leaderboard Data
async function loadLeaderboard() {
    try {
        showLoading(true);
        
        // Simulate API call
        await simulateDelay(1000);
        
        // Get current student data
        const currentStudent = JSON.parse(localStorage.getItem('studentData'));
        
        // Insert current student into leaderboard if not already there
        let leaderboardData = [...mockLeaderboardData];
        
        if (currentStudent) {
            const existingIndex = leaderboardData.findIndex(student => 
                student.name === currentStudent.name
            );
            
            if (existingIndex === -1) {
                // Add current student to leaderboard
                const studentEntry = {
                    id: currentStudent.id,
                    name: currentStudent.name,
                    points: currentStudent.points,
                    badges: currentStudent.badges.length,
                    level: getLevel(currentStudent.points),
                    avatar: 'fas fa-user',
                    isCurrentUser: true
                };
                
                leaderboardData.push(studentEntry);
            } else {
                // Update existing entry
                leaderboardData[existingIndex] = {
                    ...leaderboardData[existingIndex],
                    points: currentStudent.points,
                    badges: currentStudent.badges.length,
                    level: getLevel(currentStudent.points),
                    isCurrentUser: true
                };
            }
        }
        
        // Sort by points
        leaderboardData.sort((a, b) => b.points - a.points);
        
        // Add ranks
        leaderboardData.forEach((student, index) => {
            student.rank = index + 1;
        });
        
        showLoading(false);
        
        // Display top 3
        displayTopThree(leaderboardData.slice(0, 3));
        
        // Display full leaderboard
        displayFullLeaderboard(leaderboardData);
        
    } catch (error) {
        showLoading(false);
        console.error('Error loading leaderboard:', error);
        showNotification('Error loading leaderboard data', 'error');
    }
}

// Display Top 3 Students
function displayTopThree(topThree) {
    const topThreeContainer = document.getElementById('topThree');
    topThreeContainer.innerHTML = '';
    
    const positions = [
        { class: 'podium-1st', icon: 'fas fa-crown', color: 'text-warning', title: '1st Place' },
        { class: 'podium-2nd', icon: 'fas fa-medal', color: 'text-secondary', title: '2nd Place' },
        { class: 'podium-3rd', icon: 'fas fa-award', color: 'text-warning', title: '3rd Place' }
    ];
    
    topThree.forEach((student, index) => {
        const position = positions[index];
        const podiumCard = document.createElement('div');
        podiumCard.className = 'col-md-4 mb-4';
        
        podiumCard.innerHTML = `
            <div class="podium-card ${position.class} p-4 rounded-4 text-center h-100 ${student.isCurrentUser ? 'border border-primary border-3' : ''}">
                <div class="mb-3">
                    <i class="${position.icon} fa-3x ${position.color}"></i>
                </div>
                <h5 class="fw-bold mb-2">${student.name}</h5>
                <p class="text-muted mb-3">${position.title}</p>
                <div class="row text-center">
                    <div class="col-4">
                        <h6 class="fw-bold text-primary">${formatNumber(student.points)}</h6>
                        <small class="text-muted">Points</small>
                    </div>
                    <div class="col-4">
                        <h6 class="fw-bold text-success">${student.badges}</h6>
                        <small class="text-muted">Badges</small>
                    </div>
                    <div class="col-4">
                        <h6 class="fw-bold text-info">${student.level}</h6>
                        <small class="text-muted">Level</small>
                    </div>
                </div>
                ${student.isCurrentUser ? '<div class="mt-2"><span class="badge bg-primary">You</span></div>' : ''}
            </div>
        `;
        
        topThreeContainer.appendChild(podiumCard);
    });
}

// Display Full Leaderboard
function displayFullLeaderboard(leaderboardData) {
    const tableBody = document.getElementById('leaderboardTable');
    tableBody.innerHTML = '';
    
    leaderboardData.forEach(student => {
        const row = document.createElement('tr');
        row.className = student.isCurrentUser ? 'table-primary' : '';
        
        // Rank badge color based on position
        let rankBadgeClass = 'bg-secondary';
        if (student.rank === 1) rankBadgeClass = 'bg-warning';
        else if (student.rank === 2) rankBadgeClass = 'bg-secondary';
        else if (student.rank === 3) rankBadgeClass = 'bg-warning';
        else if (student.rank <= 10) rankBadgeClass = 'bg-info';
        
        row.innerHTML = `
            <td>
                <span class="badge ${rankBadgeClass} rounded-pill">#${student.rank}</span>
            </td>
            <td>
                <div class="d-flex align-items-center">
                    <i class="${student.avatar} fa-lg me-3 text-primary"></i>
                    <div>
                        <div class="fw-bold">${student.name}</div>
                        <small class="text-muted">Level ${student.level}</small>
                        ${student.isCurrentUser ? '<span class="badge bg-primary ms-2">You</span>' : ''}
                    </div>
                </div>
            </td>
            <td>
                <span class="fw-bold text-warning">${formatNumber(student.points)}</span>
            </td>
            <td>
                <span class="badge bg-success rounded-pill">${student.badges}</span>
            </td>
            <td>
                <div class="d-flex align-items-center">
                    <div class="progress me-2" style="width: 60px; height: 8px;">
                        <div class="progress-bar bg-info" style="width: ${(student.level / 30) * 100}%"></div>
                    </div>
                    <span class="fw-bold">${student.level}</span>
                </div>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Add competitive features
function addCompetitiveFeatures() {
    // Add refresh button
    const header = document.querySelector('h1');
    if (header) {
        const refreshBtn = document.createElement('button');
        refreshBtn.className = 'btn btn-outline-primary btn-sm ms-3';
        refreshBtn.innerHTML = '<i class="fas fa-sync-alt"></i>';
        refreshBtn.onclick = () => {
            refreshBtn.innerHTML = '<i class="fas fa-sync-alt fa-spin"></i>';
            setTimeout(() => {
                loadLeaderboard();
                refreshBtn.innerHTML = '<i class="fas fa-sync-alt"></i>';
            }, 1000);
        };
        header.appendChild(refreshBtn);
    }
    
    // Add motivational messages
    setTimeout(() => {
        const currentStudent = JSON.parse(localStorage.getItem('studentData'));
        if (currentStudent && currentStudent.rank > 10) {
            showNotification(`You're rank #${currentStudent.rank}! Complete more lessons to climb higher! 🚀`, 'info');
        } else if (currentStudent && currentStudent.rank <= 3) {
            showNotification(`Amazing! You're in the top 3! Keep up the excellent work! 🏆`, 'success');
        }
    }, 2000);
}

// Simulate real-time leaderboard updates
function startLeaderboardUpdates() {
    setInterval(() => {
        // Randomly update some student points (simulation)
        if (Math.random() > 0.8) {
            showNotification('Leaderboard updated! Someone just earned points! 📈', 'info');
        }
    }, 45000);
}

// Initialize Leaderboard Page
document.addEventListener('DOMContentLoaded', function() {
    loadLeaderboard();
    addCompetitiveFeatures();
    startLeaderboardUpdates();
    
    // Add animations
    setTimeout(() => {
        const cards = document.querySelectorAll('.podium-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('fade-in-up');
            }, index * 200);
        });
    }, 500);
});