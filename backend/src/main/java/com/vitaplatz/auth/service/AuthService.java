package com.vitaplatz.auth.service;

import com.vitaplatz.auth.dto.*;
import com.vitaplatz.auth.entity.*;
import com.vitaplatz.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public AuthResponse register(RegisterRequest request) {
        UserEntity user = new UserEntity();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setDisplayName(request.getDisplayName());
        user.setUsername(request.getUsername());
        user.setRole(Role.USER);
        user.setVerified(false);

        UserEntity savedUser = userRepository.save(user);

        return AuthResponse.builder()
                .token("generated-jwt-token")
                .user(mapToResponse(savedUser))
                .build();
    }

    public AuthResponse login(LoginRequest request) {
        UserEntity user = userRepository.findByEmail(request.getIdentifier())
                .orElseThrow(() -> new RuntimeException("Kullanıcı bulunamadı"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Geçersiz şifre");
        }

        return AuthResponse.builder()
                .token("generated-jwt-token")
                .user(mapToResponse(user))
                .build();
    }

    private UserResponse mapToResponse(UserEntity user) {
        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .displayName(user.getDisplayName())
                .username(user.getUsername())
                .role(user.getRole().name())
                .isVerified(user.isVerified())
                .avatarUrl(user.getAvatarUrl())
                .build();
    }
}
