package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.User;
import com.vitaplatz.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository repository;

    @Transactional(readOnly = true)
    public List<User> findAll() {
        return repository.findAll();
    }

    @Transactional(readOnly = true)
    public User findById(UUID id) {
        return repository.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Transactional(readOnly = true)
    public User findByEmail(String email) {
        return repository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Transactional
    public void followUser(UUID followerId, UUID targetId) {
        if (followerId.equals(targetId)) return;
        User follower = findById(followerId);
        User target = findById(targetId);
        
        target.getFollowers().add(follower);
        repository.save(target);
    }

    @Transactional
    public void unfollowUser(UUID followerId, UUID targetId) {
        User target = findById(targetId);
        target.getFollowers().removeIf(u -> u.getId().equals(followerId));
        repository.save(target);
    }
}
