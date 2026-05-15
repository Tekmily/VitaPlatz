package com.vitaplatz.backend.controller;

import com.vitaplatz.backend.domain.Post;
import com.vitaplatz.backend.service.PostService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/posts")
@RequiredArgsConstructor
public class PostController {

    private final PostService service;

    @GetMapping
    public ResponseEntity<org.springframework.data.domain.Page<Post>> getAllPosts(org.springframework.data.domain.Pageable pageable) {
        return ResponseEntity.ok(service.findAll(pageable));
    }

    @GetMapping("/feed")
    public ResponseEntity<org.springframework.data.domain.Page<Post>> getFeedPosts(org.springframework.data.domain.Pageable pageable) {
        return ResponseEntity.ok(service.getFeedPosts(pageable));
    }

    @GetMapping("/stories")
    public ResponseEntity<List<Post>> getActiveStories() {
        return ResponseEntity.ok(service.getActiveStories());
    }

    @PostMapping
    public ResponseEntity<Post> createPost(@RequestBody Post post) {
        return ResponseEntity.ok(service.create(post));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Post> getPostById(@PathVariable UUID id) {
        try {
            return ResponseEntity.ok(service.findById(id));
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping("/{id}/like")
    public ResponseEntity<Post> likePost(@PathVariable UUID id) {
        return ResponseEntity.ok(service.likePost(id));
    }
}
