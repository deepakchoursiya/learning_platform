package com.gamified.learning.controller;

import com.gamified.learning.entity.LeaderboardEntry;
import com.gamified.learning.repository.LeaderboardRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/leaderboard")
@CrossOrigin(origins = "*")
public class LeaderboardController {
    
    @Autowired
    private LeaderboardRepository leaderboardRepository;
    
    @GetMapping
    public ResponseEntity<List<LeaderboardEntry>> getLeaderboard() {
        List<LeaderboardEntry> leaderboard = leaderboardRepository.findTopByOrderByPointsDesc();
        return ResponseEntity.ok(leaderboard);
    }
}