# Gamified Learning Dashboard Backend

A Spring Boot backend application for a gamified learning system with JWT authentication, points system, badges, and leaderboard functionality.

## Features

- **Authentication**: JWT-based registration and login
- **Points System**: Track and award points to students
- **Badges**: Unlock badges based on points earned
- **Leaderboard**: View top students by points
- **H2 Database**: In-memory database for development

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new student
- `POST /api/auth/login` - Login with email and password

### Student Operations
- `GET /api/student/points` - Get student points and badges (requires JWT)
- `POST /api/student/complete` - Complete task and add points (requires JWT)

### Leaderboard
- `GET /api/leaderboard` - Get top students by points

## Running the Application

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Run the application:
   ```bash
   mvn spring-boot:run
   ```

3. The application will start on `http://localhost:8080`

4. Access H2 Console at `http://localhost:8080/h2-console`
   - JDBC URL: `jdbc:h2:file:./data/gamedb`
   - Username: `sa`
   - Password: (leave empty)

## Sample API Usage

### Register a Student
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Complete Task (Add Points)
```bash
curl -X POST http://localhost:8080/api/student/complete \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"points":25}'
```

### Get Leaderboard
```bash
curl -X GET http://localhost:8080/api/leaderboard
```

## Database Schema

- **Students**: id, name, email, password, totalPoints
- **Badges**: id, name, description, pointsRequired
- **LeaderboardEntry**: id, studentId, studentName, points

## Default Badges

The application comes with pre-configured badges:
- Beginner (10 points)
- Achiever (50 points)
- Expert (100 points)
- Master (200 points)
- Legend (500 points)