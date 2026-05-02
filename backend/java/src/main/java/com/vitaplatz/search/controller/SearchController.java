package com.vitaplatz.search.controller;

import com.vitaplatz.auth.entity.UserEntity;
import com.vitaplatz.auth.repository.UserRepository;
import com.vitaplatz.common.dto.CommonResponse;
import com.vitaplatz.field.entity.ClubEntity;
import com.vitaplatz.field.repository.ClubRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/search")
@RequiredArgsConstructor
public class SearchController {
    private final UserRepository userRepository;
    private final ClubRepository clubRepository;

    @GetMapping
    public CommonResponse<Map<String, Object>> search(@RequestParam String query) {
        Map<String, Object> results = new HashMap<>();
        // Simple search: filter by name/username containing query
        // In reality, we would use proper query methods
        results.put("users", userRepository.findAll().stream()
                .filter(u -> u.getUsername().contains(query) || (u.getName() != null && u.getName().contains(query)))
                .toList());
        results.put("clubs", clubRepository.findAll().stream()
                .filter(c -> c.getName().contains(query))
                .toList());
        return CommonResponse.success(results);
    }
}
