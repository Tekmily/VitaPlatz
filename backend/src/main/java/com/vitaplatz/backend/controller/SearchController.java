package com.vitaplatz.backend.controller;

import com.vitaplatz.backend.domain.User;
import com.vitaplatz.backend.domain.Club;
import com.vitaplatz.backend.domain.Court;
import com.vitaplatz.backend.repository.UserRepository;
import com.vitaplatz.backend.repository.ClubRepository;
import com.vitaplatz.backend.repository.CourtRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/search")
@RequiredArgsConstructor
public class SearchController {

    private final UserRepository userRepository;
    private final ClubRepository clubRepository;
    private final CourtRepository courtRepository;

    @GetMapping
    public ResponseEntity<Map<String, Object>> globalSearch(@RequestParam("q") String query) {
        Map<String, Object> results = new HashMap<>();

        // Simple fuzzy search by name/email etc using JPA standard containing
        List<User> users = userRepository.findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(query, query);
        List<Club> clubs = clubRepository.findByNameContainingIgnoreCase(query);
        List<Court> courts = courtRepository.findByNameContainingIgnoreCaseOrTypeContainingIgnoreCase(query, query);
        
        results.put("users", users);
        results.put("clubs", clubs);
        results.put("courts", courts);

        return ResponseEntity.ok(results);
    }
}
