package com.gamified.learning.service;

import com.gamified.learning.dto.StudentResponse;
import com.gamified.learning.entity.Badge;
import com.gamified.learning.entity.LeaderboardEntry;
import com.gamified.learning.entity.Student;
import com.gamified.learning.repository.BadgeRepository;
import com.gamified.learning.repository.LeaderboardRepository;
import com.gamified.learning.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class StudentService {
    
    @Autowired
    private StudentRepository studentRepository;
    
    @Autowired
    private BadgeRepository badgeRepository;
    
    @Autowired
    private LeaderboardRepository leaderboardRepository;
    
    public StudentResponse getStudentPoints(String email) {
        Optional<Student> studentOpt = studentRepository.findByEmail(email);
        if (studentOpt.isEmpty()) {
            return null;
        }
        
        Student student = studentOpt.get();
        List<Badge> badges = badgeRepository.findByPointsRequiredLessThanEqual(student.getTotalPoints());
        
        return new StudentResponse(
            student.getId(),
            student.getName(),
            student.getEmail(),
            student.getTotalPoints(),
            badges
        );
    }
    
    public StudentResponse completeTask(String email, Integer points) {
        Optional<Student> studentOpt = studentRepository.findByEmail(email);
        if (studentOpt.isEmpty()) {
            return null;
        }
        
        Student student = studentOpt.get();
        student.setTotalPoints(student.getTotalPoints() + points);
        studentRepository.save(student);
        
        // Update leaderboard
        Optional<LeaderboardEntry> entryOpt = leaderboardRepository.findByStudentId(student.getId());
        if (entryOpt.isPresent()) {
            LeaderboardEntry entry = entryOpt.get();
            entry.setPoints(student.getTotalPoints());
            leaderboardRepository.save(entry);
        }
        
        List<Badge> badges = badgeRepository.findByPointsRequiredLessThanEqual(student.getTotalPoints());
        
        return new StudentResponse(
            student.getId(),
            student.getName(),
            student.getEmail(),
            student.getTotalPoints(),
            badges
        );
    }
}