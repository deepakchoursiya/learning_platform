# Gamified Learning Dashboard - Frontend

A colorful and responsive frontend for a gamified learning platform built with HTML, CSS, JavaScript, and Bootstrap 5.

## 🎮 Features

- **Student Dashboard**: View points, badges, and learning progress
- **Interactive Leaderboard**: See top students and competitive rankings
- **Lessons & Quizzes**: Complete interactive lessons and quizzes
- **Profile Management**: View achievements and edit profile
- **Authentication**: Login and signup functionality
- **Real-time Notifications**: Points earned, badges unlocked, leaderboard updates
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## 🎨 Design Features

- **Colorful Theme**: Bright, gamified UI with gradients and animations
- **Bootstrap 5**: Modern responsive layout
- **Font Awesome Icons**: Beautiful icons for badges and UI elements
- **SweetAlert2**: Attractive notifications and modals
- **Smooth Animations**: Hover effects and transitions
- **Mobile-First**: Responsive design for all screen sizes

## 📁 Project Structure

```
frontend/
├── index.html          # Dashboard page
├── login.html          # Login page
├── signup.html         # Registration page
├── leaderboard.html    # Leaderboard page
├── lessons.html        # Lessons & Quizzes page
├── profile.html        # Profile page
├── css/
│   └── style.css       # Custom styles
├── js/
│   ├── app.js          # Main app utilities
│   ├── auth.js         # Authentication logic
│   ├── dashboard.js    # Dashboard functionality
│   ├── lessons.js      # Lessons & quizzes logic
│   ├── leaderboard.js  # Leaderboard functionality
│   └── profile.js      # Profile management
└── images/             # Image assets (placeholder)
```

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional but recommended)

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd frontend
   ```

2. **Open with a local server** (recommended)
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Or open directly in browser**
   - Open `login.html` in your web browser
   - Note: Some features may not work without a local server due to CORS restrictions

### Demo Accounts

The application includes demo accounts for testing:

- **Student Demo**: `student@demo.com` / `demo123`
- **Top Student Demo**: `top@demo.com` / `demo123`

## 🎯 Pages Overview

### 1. Login/Signup (`login.html`, `signup.html`)
- Clean authentication forms
- Demo account buttons for testing
- Form validation and error handling

### 2. Dashboard (`index.html`)
- Welcome message with student name
- Points, badges, and rank statistics
- Recent badges display
- Learning progress charts
- Quick action buttons

### 3. Leaderboard (`leaderboard.html`)
- Top 3 students podium display
- Full rankings table
- Real-time updates simulation
- Current user highlighting

### 4. Lessons & Quizzes (`lessons.html`)
- Subject-based tabs (Math, Science, English)
- Interactive lesson cards
- Quiz simulation with questions
- Progress tracking

### 5. Profile (`profile.html`)
- Student information display
- All badges collection
- Recent activity timeline
- Profile editing functionality

## 🔧 API Integration

The frontend is designed to work with the following API endpoints:

```javascript
// Authentication
POST /api/auth/register    // Register new student
POST /api/auth/login       // Student login

// Student Data
GET /api/student/points    // Get student points & badges
POST /api/student/complete // Complete lesson/quiz

// Leaderboard
GET /api/leaderboard       // Get top students
```

### Mock Data

Currently, the application uses mock data for demonstration:
- Local storage for user sessions
- Simulated API calls with delays
- Random data generation for testing

## 🎨 Customization

### Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    --success-color: #10b981;
    --warning-color: #f59e0b;
    /* ... */
}
```

### Badges
Add new badges in `js/app.js`:
```javascript
function getBadgeIcon(badgeName) {
    const badges = {
        'New Badge': 'fas fa-icon-name',
        // Add more badges here
    };
}
```

### Notifications
Customize notifications in `js/app.js`:
```javascript
function showNotification(message, type = 'success', title = '') {
    // Customize SweetAlert2 configuration
}
```

## 📱 Responsive Design

The application is fully responsive and includes:
- Mobile-first CSS approach
- Bootstrap 5 grid system
- Flexible layouts for all screen sizes
- Touch-friendly buttons and interactions

## 🔒 Security Notes

For production deployment:
- Implement proper authentication
- Use HTTPS for all communications
- Validate all user inputs
- Implement rate limiting
- Use secure session management

## 🚀 Deployment

### Static Hosting
Deploy to any static hosting service:
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront

### With Backend
1. Update `API_BASE_URL` in `js/app.js`
2. Configure CORS on your backend
3. Deploy frontend and backend together

## 🎮 Features in Detail

### Gamification Elements
- **Points System**: Earn points for completing activities
- **Badges**: Unlock achievements for milestones
- **Levels**: Progress through levels based on points
- **Leaderboard**: Compete with other students
- **Streaks**: Maintain learning consistency

### Interactive Elements
- **Hover Effects**: Cards and buttons respond to mouse interaction
- **Animations**: Smooth transitions and loading states
- **Real-time Updates**: Simulated live data updates
- **Progress Bars**: Visual progress indicators
- **Notifications**: Instant feedback for user actions

## 🐛 Troubleshooting

### Common Issues

1. **Blank page or errors**
   - Check browser console for JavaScript errors
   - Ensure all files are in correct directories
   - Use a local server instead of opening files directly

2. **Styles not loading**
   - Verify CSS file paths
   - Check for typos in file names
   - Clear browser cache

3. **API calls failing**
   - Update API_BASE_URL in app.js
   - Check CORS configuration
   - Verify backend is running

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For questions or issues:
- Check the troubleshooting section
- Review browser console for errors
- Create an issue in the repository

---

**Happy Learning! 🎓✨**