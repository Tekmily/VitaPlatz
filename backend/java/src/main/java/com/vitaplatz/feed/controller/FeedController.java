package com.vitaplatz.feed.controller;

import com.vitaplatz.common.dto.CommonResponse;
import com.vitaplatz.feed.service.FeedService;
import com.vitaplatz.post.entity.PostEntity;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/feed")
@RequiredArgsConstructor
public class FeedController {
    private final FeedService feedService;

    @GetMapping
    public CommonResponse<List<PostEntity>> getFeed() {
        return CommonResponse.success(feedService.getGlobalFeed());
    }
}
