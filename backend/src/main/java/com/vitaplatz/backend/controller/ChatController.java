package com.vitaplatz.backend.controller;

import com.vitaplatz.backend.domain.ChatMessage;
import com.vitaplatz.backend.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/chat")
@RequiredArgsConstructor
public class ChatController {
    private final ChatService service;

    @GetMapping("/conversation/{u1}/{u2}")
    public ResponseEntity<List<ChatMessage>> getConversation(@PathVariable UUID u1, @PathVariable UUID u2) {
        return ResponseEntity.ok(service.getConversation(u1, u2));
    }

    @PostMapping("/send")
    public ResponseEntity<ChatMessage> sendMessage(@RequestBody ChatMessage message) {
        return ResponseEntity.ok(service.sendMessage(message));
    }

    @PostMapping("/read/{receiverId}/{senderId}")
    public ResponseEntity<Void> markAsRead(@PathVariable UUID receiverId, @PathVariable UUID senderId) {
        service.markAsRead(receiverId, senderId);
        return ResponseEntity.noContent().build();
    }
}
