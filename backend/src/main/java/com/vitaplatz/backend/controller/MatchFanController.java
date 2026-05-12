package com.vitaplatz.backend.controller;

import com.vitaplatz.backend.domain.FanMessage;
import com.vitaplatz.backend.domain.FanReaction;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/matches/{matchId}/fan-room")
public class MatchFanController {

    // These would ideally inject FanRoomService/Repository
    
    @GetMapping("/messages")
    public ResponseEntity<?> getMessages(@PathVariable UUID matchId) {
        return ResponseEntity.ok("Messages for match " + matchId);
    }

    @PostMapping("/messages")
    public ResponseEntity<?> sendMessage(@PathVariable UUID matchId, @RequestBody FanMessage message) {
        return ResponseEntity.ok("Message sent");
    }

    @PostMapping("/reactions")
    public ResponseEntity<?> react(@PathVariable UUID matchId, @RequestBody FanReaction reaction) {
        return ResponseEntity.ok("Reaction registered");
    }
}
