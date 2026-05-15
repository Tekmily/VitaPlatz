package com.vitaplatz.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;
import java.util.Map;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
    private String role;
    
    // Additional fields mapped from React Auth.tsx
    private String avatar;
    private String coverPhoto;
    private String location;
    private String branch;
    private String level;
    private String bio;
    private String accountRole;
    private String sportRole;
    private List<LookingForMateDto> lookingForMates;
    private Map<String, Object> extraDetails;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class LookingForMateDto {
        private String branch;
        private boolean isEnabled;
    }
}
