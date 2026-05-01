package com.vitaplatz.feed.controller;

import com.vitaplatz.common.response.ApiResponse;
import com.vitaplatz.feed.service.FeedService;
import com.vitaplatz.post.dto.PostResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/feed")
@RequiredArgsConstructor
public class FeedController {

    private final FeedService feedService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<PostResponse>>> getFeed(@RequestHeader("X-User-Id") UUID userId) {
        return ResponseEntity.ok(ApiResponse.success(feedService.getFeed(userId)));
    }
}
