package com.vitaplatz.backend.controller;

import com.vitaplatz.backend.domain.Tournament;
import com.vitaplatz.backend.service.TournamentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/tournaments")
@RequiredArgsConstructor
public class TournamentController {
    private final TournamentService service;

    @GetMapping
    public ResponseEntity<List<Tournament>> getAllTournaments() {
        return ResponseEntity.ok(service.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Tournament> getTournamentById(@PathVariable UUID id) {
        return service.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Tournament> createTournament(@RequestBody Tournament tournament) {
        return ResponseEntity.ok(service.save(tournament));
    }

    @PostMapping("/{id}/register")
    public ResponseEntity<String> register(@PathVariable UUID id, @RequestBody Map<String, String> request) {
        UUID userId = UUID.fromString(request.get("userId"));
        service.registerForTournament(id, userId);
        return ResponseEntity.ok("Successfully registered for the tournament.");
    }

    @PostMapping("/{id}/schedule")
    public ResponseEntity<Tournament> generateSchedule(@PathVariable UUID id) {
        return ResponseEntity.ok(service.generateSchedule(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTournament(@PathVariable UUID id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
