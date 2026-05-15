package com.vitaplatz.backend.controller;

import com.vitaplatz.backend.domain.Club;
import com.vitaplatz.backend.service.ClubService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/clubs")
@RequiredArgsConstructor
public class ClubController {
    private final ClubService service;

    @GetMapping
    public ResponseEntity<List<Club>> getAllClubs() {
        return ResponseEntity.ok(service.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Club> getClubById(@PathVariable UUID id) {
        return service.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/{clubId}/memberships/{userId}")
    public ResponseEntity<String> requestMembership(@PathVariable UUID clubId, @PathVariable UUID userId) {
        String result = service.requestMembership(clubId, userId);
        return ResponseEntity.ok(result);
    }
    
    @PostMapping("/{clubId}/memberships/{userId}/leave")
    public ResponseEntity<Void> leaveMembership(@PathVariable UUID clubId, @PathVariable UUID userId) {
        service.leaveMembership(clubId, userId);
        return ResponseEntity.ok().build();
    }

    @PostMapping
    public ResponseEntity<Club> createClub(@RequestBody Club club) {
        return ResponseEntity.ok(service.save(club));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteClub(@PathVariable UUID id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
