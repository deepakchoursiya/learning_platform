package com.gamified.learning.repository;

import com.gamified.learning.entity.LeaderboardEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface LeaderboardRepository extends JpaRepository<LeaderboardEntry, Long> {
    Optional<LeaderboardEntry> findByStudentId(Long studentId);
    
    @Query("SELECT l FROM LeaderboardEntry l ORDER BY l.points DESC")
    List<LeaderboardEntry> findTopByOrderByPointsDesc();
}