package com.vitaplatz.backend.controller;

import com.vitaplatz.backend.domain.FollowRequest;
import com.vitaplatz.backend.domain.User;
import com.vitaplatz.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

import java.util.List;
import java.util.Set;
import java.util.UUID;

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

    @PatchMapping("/{id}")
    public ResponseEntity<User> patchUser(@PathVariable UUID id, @RequestBody Map<String, Object> updates) {
        return ResponseEntity.ok(service.updateUser(id, updates));
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<User> getUserByEmail(@PathVariable String email) {
        return ResponseEntity.ok(service.findByEmail(email));
    }

    @PostMapping("/{id}/toggle-privacy")
    public ResponseEntity<Void> togglePrivacy(@PathVariable UUID id) {
        service.togglePrivacy(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/follow/{targetId}")
    public ResponseEntity<String> followUser(@PathVariable UUID id, @PathVariable UUID targetId) {
        String result = service.followUser(id, targetId);
        return ResponseEntity.ok(result);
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

    @GetMapping("/{id}/follow-requests")
    public ResponseEntity<List<FollowRequest>> getFollowRequests(@PathVariable UUID id) {
        return ResponseEntity.ok(service.getPendingFollowRequests(id));
    }

    @GetMapping("/{id}/sent-requests")
    public ResponseEntity<List<FollowRequest>> getSentRequests(@PathVariable UUID id) {
        return ResponseEntity.ok(service.getSentFollowRequests(id));
    }

    @PostMapping("/{id}/follow-requests/{requestId}/approve")
    public ResponseEntity<Void> approveFollowRequest(@PathVariable UUID id, @PathVariable UUID requestId) {
        service.respondToFollowRequest(id, requestId, true);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/follow-requests/{requestId}/reject")
    public ResponseEntity<Void> rejectFollowRequest(@PathVariable UUID id, @PathVariable UUID requestId) {
        service.respondToFollowRequest(id, requestId, false);
        return ResponseEntity.ok().build();
    }
}
