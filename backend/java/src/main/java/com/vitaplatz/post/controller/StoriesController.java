package com.vitaplatz.post.controller;

import com.vitaplatz.common.dto.CommonResponse;
import com.vitaplatz.post.entity.StoriesEntity;
import com.vitaplatz.post.service.StoriesService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/stories")
@RequiredArgsConstructor
public class StoriesController {
    private final StoriesService storiesService;

    @GetMapping
    public CommonResponse<List<StoriesEntity>> getAllStories() {
        return CommonResponse.success(storiesService.getAllStories());
    }

    @GetMapping("/user/{userId}")
    public CommonResponse<List<StoriesEntity>> getStoriesByUserId(@PathVariable UUID userId) {
        return CommonResponse.success(storiesService.getStoriesByUserId(userId));
    }
}
