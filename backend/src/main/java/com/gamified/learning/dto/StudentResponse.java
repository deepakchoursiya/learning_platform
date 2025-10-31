package com.gamified.learning.dto;

import com.gamified.learning.entity.Badge;
import java.util.List;

public class StudentResponse {
    private Long id;
    private String name;
    private String email;
    private Integer totalPoints;
    private List<Badge> badges;
    
    public StudentResponse() {}
    
    public StudentResponse(Long id, String name, String email, Integer totalPoints, List<Badge> badges) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.totalPoints = totalPoints;
        this.badges = badges;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public Integer getTotalPoints() { return totalPoints; }
    public void setTotalPoints(Integer totalPoints) { this.totalPoints = totalPoints; }
    
    public List<Badge> getBadges() { return badges; }
    public void setBadges(List<Badge> badges) { this.badges = badges; }
}