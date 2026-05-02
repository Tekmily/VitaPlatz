package com.vitaplatz.post.controller;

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
    public List<StoriesEntity> getAllStories() {
        return storiesService.getAllStories();
    }

    @GetMapping("/user/{userId}")
    public List<StoriesEntity> getStoriesByUserId(@PathVariable UUID userId) {
        return storiesService.getStoriesByUserId(userId);
    }
}
