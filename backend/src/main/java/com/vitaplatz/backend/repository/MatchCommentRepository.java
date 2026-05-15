package com.vitaplatz.backend.repository;

import com.vitaplatz.backend.domain.MatchComment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface MatchCommentRepository extends JpaRepository<MatchComment, UUID> {
    List<MatchComment> findByMatchIdOrderByCreatedAtDesc(UUID matchId);
}
