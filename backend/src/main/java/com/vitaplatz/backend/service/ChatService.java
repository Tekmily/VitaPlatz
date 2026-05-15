package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.ChatMessage;
import com.vitaplatz.backend.repository.ChatMessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ChatService {
    private final ChatMessageRepository repository;

    @Transactional(readOnly = true)
    public List<ChatMessage> getConversation(UUID u1, UUID u2) {
        return repository.findConversation(u1, u2);
    }

    @Transactional(readOnly = true)
    public List<ChatMessage> getClubMessages(UUID clubId) {
        return repository.findByClubIdOrderByCreatedAtAsc(clubId);
    }

    @Transactional
    public ChatMessage sendMessage(ChatMessage message) {
        return repository.save(message);
    }

    @Transactional
    public void markAsRead(UUID receiverId, UUID senderId) {
        List<ChatMessage> unread = repository.findByReceiverIdAndIsReadFalse(receiverId);
        unread.stream()
            .filter(m -> m.getSender().getId().equals(senderId))
            .forEach(m -> {
                m.setIsRead(true);
                repository.save(m);
            });
    }
}
