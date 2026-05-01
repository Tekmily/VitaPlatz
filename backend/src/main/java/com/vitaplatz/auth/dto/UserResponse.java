package com.vitaplatz.auth.dto;

import lombok.Builder;
import lombok.Data;
import java.util.UUID;

@Data
@Builder
public class UserResponse {
    private UUID id;
    private String email;
    private String displayName;
    private String username;
    private String role;
    private boolean isVerified;
    private String avatarUrl;
}
