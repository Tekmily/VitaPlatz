package com.vitaplatz.backend.repository;

import com.vitaplatz.backend.domain.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.UUID;

public interface ChatMessageRepository extends JpaRepository<ChatMessage, UUID> {
    @Query("SELECT m FROM ChatMessage m WHERE (m.sender.id = :u1 AND m.receiver.id = :u2) OR (m.sender.id = :u2 AND m.receiver.id = :u1) ORDER BY m.createdAt ASC")
    List<ChatMessage> findConversation(UUID u1, UUID u2);

    List<ChatMessage> findByClubIdOrderByCreatedAtAsc(UUID clubId);

    List<ChatMessage> findByReceiverIdAndIsReadFalse(UUID receiverId);
}
