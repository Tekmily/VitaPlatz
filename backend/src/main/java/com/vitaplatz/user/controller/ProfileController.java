package com.vitaplatz.user.controller;

import com.vitaplatz.common.response.ApiResponse;
import com.vitaplatz.user.entity.ProfileEntity;
import com.vitaplatz.user.service.ProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class ProfileController {

    private final ProfileService profileService;

    @GetMapping("/{userId}/profile")
    public ResponseEntity<ApiResponse<ProfileEntity>> getProfile(@PathVariable UUID userId) {
        return ResponseEntity.ok(ApiResponse.success(profileService.getProfile(userId)));
    }
}
