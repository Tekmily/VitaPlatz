package com.vitaplatz.backend.controller;

import com.vitaplatz.backend.domain.Court;
import com.vitaplatz.backend.repository.CourtRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/courts")
@RequiredArgsConstructor
public class CourtController {
    private final CourtRepository repository;

    @GetMapping
    public ResponseEntity<List<Court>> getAllCourts() {
        return ResponseEntity.ok(repository.findAll());
    }
}
