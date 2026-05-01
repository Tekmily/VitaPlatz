package com.vitaplatz.search.controller;

import com.vitaplatz.common.response.ApiResponse;
import com.vitaplatz.post.dto.PostResponse;
import com.vitaplatz.user.entity.ProfileEntity;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/search")
@RequiredArgsConstructor
public class SearchController {

    // private final SearchService searchService; 

    @GetMapping("/posts")
    public ApiResponse<List<PostResponse>> searchPosts(@RequestParam String query) {
        // searchService.searchPosts(query)
        return ApiResponse.success(List.of());
    }

    @GetMapping("/users")
    public ApiResponse<List<ProfileEntity>> searchUsers(@RequestParam String query) {
        // searchService.searchUsers(query)
        return ApiResponse.success(List.of());
    }
}
