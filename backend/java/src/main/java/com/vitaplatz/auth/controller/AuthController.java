package com.vitaplatz.auth.controller;

import com.vitaplatz.auth.entity.UserEntity;
import com.vitaplatz.auth.service.AuthService;
import com.vitaplatz.common.dto.CommonResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<CommonResponse<UserEntity>> register(@RequestBody UserEntity user) {
        return ResponseEntity.ok(CommonResponse.success(authService.register(user)));
    }

    @PostMapping("/login")
    public ResponseEntity<CommonResponse<Object>> login(@RequestParam String email, @RequestParam String password) {
        return authService.login(email, password)
                .map(user -> ResponseEntity.ok(CommonResponse.success((Object) user)))
                .orElse(ResponseEntity.status(401).body(CommonResponse.error("Invalid credentials")));
    }
}
