package com.gamified.learning.controller;

import com.gamified.learning.config.JwtUtil;
import com.gamified.learning.dto.StudentResponse;
import com.gamified.learning.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/student")
@CrossOrigin(origins = "*")
public class StudentController {
    
    @Autowired
    private StudentService studentService;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @GetMapping("/points")
    public ResponseEntity<StudentResponse> getPoints(@RequestHeader("Authorization") String token) {
        String email = jwtUtil.getEmailFromToken(token.replace("Bearer ", ""));
        StudentResponse response = studentService.getStudentPoints(email);
        return ResponseEntity.ok(response);
    }
    
    @PostMapping("/complete")
    public ResponseEntity<StudentResponse> completeTask(
            @RequestHeader("Authorization") String token,
            @RequestBody Map<String, Integer> request) {
        String email = jwtUtil.getEmailFromToken(token.replace("Bearer ", ""));
        Integer points = request.get("points");
        StudentResponse response = studentService.completeTask(email, points);
        return ResponseEntity.ok(response);
    }
}