package com.vitaplatz.backend.controller;

import com.vitaplatz.backend.domain.User;
import com.vitaplatz.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.UUID;
import java.util.Set;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {
    private final UserService service;

    @GetMapping
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(service.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable UUID id) {
        return ResponseEntity.ok(service.findById(id));
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<User> getUserByEmail(@PathVariable String email) {
        return ResponseEntity.ok(service.findByEmail(email));
    }

    @PostMapping("/{id}/follow/{targetId}")
    public ResponseEntity<Void> followUser(@PathVariable UUID id, @PathVariable UUID targetId) {
        service.followUser(id, targetId);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/unfollow/{targetId}")
    public ResponseEntity<Void> unfollowUser(@PathVariable UUID id, @PathVariable UUID targetId) {
        service.unfollowUser(id, targetId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{id}/followers")
    public ResponseEntity<Set<User>> getFollowers(@PathVariable UUID id) {
        return ResponseEntity.ok(service.findById(id).getFollowers());
    }

    @GetMapping("/{id}/following")
    public ResponseEntity<Set<User>> getFollowing(@PathVariable UUID id) {
        return ResponseEntity.ok(service.findById(id).getFollowing());
    }
}
