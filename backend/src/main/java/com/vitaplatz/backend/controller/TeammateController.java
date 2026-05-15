package com.vitaplatz.backend.controller;

import com.vitaplatz.backend.domain.User;
import com.vitaplatz.backend.service.TeammateService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/teammates")
@RequiredArgsConstructor
public class TeammateController {

    private final TeammateService teammateService;

    @GetMapping
    public ResponseEntity<List<User>> findTeammates(
            @RequestParam(required = false, defaultValue = "All") String branch,
            @RequestParam(required = false, defaultValue = "Orta") String level,
            @RequestParam(required = false) String role,
            @RequestParam(required = false) Double lat,
            @RequestParam(required = false) Double lon) {
        return ResponseEntity.ok(teammateService.findTeammates(branch, level, role, lat, lon));
    }

    @PostMapping("/{userId}/status")
    public ResponseEntity<Void> updateStatus(@PathVariable UUID userId, @RequestParam boolean active) {
        teammateService.updateTeammateStatus(userId, active);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{receiverId}/request")
    public ResponseEntity<Void> sendRequest(
            @PathVariable UUID receiverId,
            @RequestParam UUID senderId,
            @RequestParam String type) {
        teammateService.sendRequest(senderId, receiverId, type);
        return ResponseEntity.ok().build();
    }
}
