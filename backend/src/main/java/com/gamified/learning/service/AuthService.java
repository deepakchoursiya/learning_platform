package com.gamified.learning.service;

import com.gamified.learning.config.JwtUtil;
import com.gamified.learning.dto.LoginRequest;
import com.gamified.learning.dto.RegisterRequest;
import com.gamified.learning.entity.LeaderboardEntry;
import com.gamified.learning.entity.Student;
import com.gamified.learning.repository.LeaderboardRepository;
import com.gamified.learning.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class AuthService {
    
    @Autowired
    private StudentRepository studentRepository;
    
    @Autowired
    private LeaderboardRepository leaderboardRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    public Map<String, Object> register(RegisterRequest request) {
        Map<String, Object> response = new HashMap<>();
        
        if (studentRepository.findByEmail(request.getEmail()).isPresent()) {
            response.put("success", false);
            response.put("message", "Email already exists");
            return response;
        }
        
        Student student = new Student(
            request.getName(),
            request.getEmail(),
            passwordEncoder.encode(request.getPassword())
        );
        
        Student savedStudent = studentRepository.save(student);
        
        // Create leaderboard entry
        LeaderboardEntry entry = new LeaderboardEntry(
            savedStudent.getId(),
            savedStudent.getName(),
            savedStudent.getTotalPoints()
        );
        leaderboardRepository.save(entry);
        
        String token = jwtUtil.generateToken(savedStudent.getEmail());
        
        response.put("success", true);
        response.put("token", token);
        response.put("student", savedStudent);
        return response;
    }
    
    public Map<String, Object> login(LoginRequest request) {
        Map<String, Object> response = new HashMap<>();
        
        Optional<Student> studentOpt = studentRepository.findByEmail(request.getEmail());
        if (studentOpt.isEmpty()) {
            response.put("success", false);
            response.put("message", "Invalid credentials");
            return response;
        }
        
        Student student = studentOpt.get();
        if (!passwordEncoder.matches(request.getPassword(), student.getPassword())) {
            response.put("success", false);
            response.put("message", "Invalid credentials");
            return response;
        }
        
        String token = jwtUtil.generateToken(student.getEmail());
        
        response.put("success", true);
        response.put("token", token);
        response.put("student", student);
        return response;
    }
}