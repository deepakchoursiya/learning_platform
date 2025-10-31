package com.gamified.learning.config;

import com.gamified.learning.entity.Badge;
import com.gamified.learning.repository.BadgeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private BadgeRepository badgeRepository;
    
    @Override
    public void run(String... args) throws Exception {
        if (badgeRepository.count() == 0) {
            badgeRepository.save(new Badge("Beginner", "Complete your first task", 10));
            badgeRepository.save(new Badge("Achiever", "Earn 50 points", 50));
            badgeRepository.save(new Badge("Expert", "Earn 100 points", 100));
            badgeRepository.save(new Badge("Master", "Earn 200 points", 200));
            badgeRepository.save(new Badge("Legend", "Earn 500 points", 500));
        }
    }
}