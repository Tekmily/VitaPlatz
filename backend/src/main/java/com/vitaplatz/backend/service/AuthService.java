package com.vitaplatz.backend.service;

import com.vitaplatz.backend.config.JwtService;
import com.vitaplatz.backend.domain.User;
import com.vitaplatz.backend.domain.TeammatePreference;
import com.vitaplatz.backend.dto.AuthenticationResponse;
import com.vitaplatz.backend.dto.RegisterRequest;
import com.vitaplatz.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthenticationResponse register(RegisterRequest request) {
        var user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(request.getRole() != null ? request.getRole() : "ROLE_USER")
                .profileImage(request.getAvatar())
                .city(request.getLocation() != null ? request.getLocation() : "")
                .level(request.getLevel())
                .bio(request.getBio())
                .preferredSport(request.getBranch())
                .vtcoinBalance(0.0)
                .isPrivate(false)
                .searchingForTeammates(false) // Default to false, handled by preferences below
                .teammatePreferences(new ArrayList<>())
                .build();

        // Handle lookingForMates
        if (request.getLookingForMates() != null) {
            for (RegisterRequest.LookingForMateDto pref : request.getLookingForMates()) {
                var tp = TeammatePreference.builder()
                        .user(user)
                        .branchId(pref.getBranch())
                        .searchingForTeammates(pref.isEnabled())
                        // Other defaults or mappings could go here if more fields are present in RegisterRequest
                        .build();
                user.getTeammatePreferences().add(tp);

                if (pref.isEnabled() && !user.isSearchingForTeammates()) {
                     user.setSearchingForTeammates(true);
                }
            }
        }

        repository.save(user);
        var jwtToken = jwtService.generateToken(user);
        return AuthenticationResponse.builder()
                .token(jwtToken)
                .user(user)
                .build();
    }

    public AuthenticationResponse authenticate(RegisterRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );
        var user = repository.findByEmail(request.getEmail())
                .orElseThrow();
        var jwtToken = jwtService.generateToken(user);
        return AuthenticationResponse.builder()
                .token(jwtToken)
                .user(user)
                .build();
    }
}
