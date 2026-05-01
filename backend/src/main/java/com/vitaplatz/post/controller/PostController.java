package com.vitaplatz.post.controller;

import com.vitaplatz.common.response.ApiResponse;
import com.vitaplatz.post.dto.*;
import com.vitaplatz.post.service.PostService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/posts")
@RequiredArgsConstructor
public class PostController {

    private final PostService postService;

    @PostMapping
    public ResponseEntity<ApiResponse<PostResponse>> createPost(@RequestHeader("X-User-Id") UUID userId, @RequestBody CreatePostRequest request) {
        return ResponseEntity.ok(ApiResponse.success(postService.createPost(userId, request)));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<PostResponse>>> getUserPosts(@PathVariable UUID userId) {
        return ResponseEntity.ok(ApiResponse.success(postService.getUserPosts(userId)));
    }
}
