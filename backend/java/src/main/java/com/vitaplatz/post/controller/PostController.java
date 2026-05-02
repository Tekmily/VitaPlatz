package com.vitaplatz.post.controller;

import com.vitaplatz.common.dto.CommonResponse;
import com.vitaplatz.post.entity.PostEntity;
import com.vitaplatz.post.service.PostRepositoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/posts")
@RequiredArgsConstructor
public class PostController {
    private final PostRepositoryService postService;

    @GetMapping
    public CommonResponse<List<PostEntity>> getAllPosts() {
        return CommonResponse.success(postService.getAllPosts());
    }

    @GetMapping("/user/{userId}")
    public CommonResponse<List<PostEntity>> getPostsByUserId(@PathVariable UUID userId) {
        return CommonResponse.success(postService.getPostsByUserId(userId));
    }

    @PostMapping
    public CommonResponse<PostEntity> createPost(@RequestBody PostEntity post) {
        return CommonResponse.success(postService.createPost(post));
    }
}
