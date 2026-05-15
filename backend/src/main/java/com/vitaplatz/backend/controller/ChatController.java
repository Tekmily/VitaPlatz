package com.vitaplatz.backend.controller;

import com.vitaplatz.backend.domain.ChatMessage;
import com.vitaplatz.backend.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class ChatController {
    private final ChatService service;

    @GetMapping("/chat/conversation/{u1}/{u2}")
    public ResponseEntity<List<ChatMessage>> getConversation(@PathVariable UUID u1, @PathVariable UUID u2) {
        return ResponseEntity.ok(service.getConversation(u1, u2));
    }

    @GetMapping("/clubs/{clubId}/messages")
    public ResponseEntity<List<ChatMessage>> getClubMessages(@PathVariable UUID clubId) {
        return ResponseEntity.ok(service.getClubMessages(clubId));
    }

    @PostMapping("/clubs/{clubId}/messages")
    public ResponseEntity<ChatMessage> sendClubMessage(@PathVariable UUID clubId, @RequestBody ChatMessage message) {
        // Set club from path if needed, but usually it's in the message object or handled by service
        return ResponseEntity.ok(service.sendMessage(message));
    }

    @PostMapping("/chat/send")
    public ResponseEntity<ChatMessage> sendMessage(@RequestBody ChatMessage message) {
        return ResponseEntity.ok(service.sendMessage(message));
    }

    @PostMapping("/read/{receiverId}/{senderId}")
    public ResponseEntity<Void> markAsRead(@PathVariable UUID receiverId, @PathVariable UUID senderId) {
        service.markAsRead(receiverId, senderId);
        return ResponseEntity.noContent().build();
    }
}
