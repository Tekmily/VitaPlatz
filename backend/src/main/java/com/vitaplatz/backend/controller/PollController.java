package com.vitaplatz.backend.controller;

import com.vitaplatz.backend.domain.Poll;
import com.vitaplatz.backend.service.PollService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/polls")
@RequiredArgsConstructor
public class PollController {

    private final PollService pollService;

    @GetMapping("/match/{matchId}")
    public ResponseEntity<List<Poll>> getMatchPolls(@PathVariable UUID matchId) {
        return ResponseEntity.ok(pollService.getMatchPolls(matchId));
    }

    @PostMapping("/{pollId}/vote")
    public ResponseEntity<Void> vote(
            @PathVariable UUID pollId,
            @RequestParam UUID userId,
            @RequestParam UUID optionId) {
        pollService.vote(userId, pollId, optionId);
        return ResponseEntity.ok().build();
    }
}
