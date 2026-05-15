package com.vitaplatz.backend.repository;

import com.vitaplatz.backend.domain.PollVote;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface PollVoteRepository extends JpaRepository<PollVote, UUID> {
    boolean existsByPollIdAndUserId(UUID pollId, UUID userId);
}
