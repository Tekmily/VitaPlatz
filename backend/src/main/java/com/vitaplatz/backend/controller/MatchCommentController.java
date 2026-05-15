package com.vitaplatz.backend.controller;

import com.vitaplatz.backend.domain.MatchComment;
import com.vitaplatz.backend.service.MatchCommentService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/matches")
@RequiredArgsConstructor
public class MatchCommentController {
    private final MatchCommentService service;

    @GetMapping("/{matchId}/comments")
    public ResponseEntity<List<MatchComment>> getComments(@PathVariable UUID matchId) {
        return ResponseEntity.ok(service.getCommentsByMatch(matchId));
    }

    @PostMapping("/{matchId}/comments")
    public ResponseEntity<MatchComment> addComment(
            @PathVariable UUID matchId,
            @RequestBody CommentRequest request) {
        return ResponseEntity.ok(service.addComment(matchId, request.getUserId(), request.getContent()));
    }

    @DeleteMapping("/comments/{id}")
    public ResponseEntity<Void> deleteComment(@PathVariable UUID id, @RequestParam UUID userId) {
        service.deleteComment(id, userId);
        return ResponseEntity.ok().build();
    }

    @Data
    public static class CommentRequest {
        private UUID userId;
        private String content;
    }
}
