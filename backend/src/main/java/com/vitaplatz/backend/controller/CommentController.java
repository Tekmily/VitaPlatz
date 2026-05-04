package com.vitaplatz.backend.controller;

import com.vitaplatz.backend.domain.Comment;
import com.vitaplatz.backend.repository.CommentRepository;
import com.vitaplatz.backend.service.PostService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/posts/{postId}/comments")
@RequiredArgsConstructor
public class CommentController {

    private final CommentRepository commentRepository;
    private final PostService postService;

    @GetMapping
    public ResponseEntity<List<Comment>> getComments(@PathVariable UUID postId) {
        return ResponseEntity.ok(commentRepository.findByPostIdOrderByCreatedAtDesc(postId));
    }

    @PostMapping
    public ResponseEntity<Void> addComment(@PathVariable UUID postId, @RequestBody Comment comment) {
        postService.addComment(postId, comment);
        return ResponseEntity.ok().build();
    }
}
