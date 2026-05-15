package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.Match;
import com.vitaplatz.backend.domain.MatchComment;
import com.vitaplatz.backend.domain.User;
import com.vitaplatz.backend.repository.MatchCommentRepository;
import com.vitaplatz.backend.repository.MatchRepository;
import com.vitaplatz.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class MatchCommentService {
    private final MatchCommentRepository repository;
    private final MatchRepository matchRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public List<MatchComment> getCommentsByMatch(UUID matchId) {
        return repository.findByMatchIdOrderByCreatedAtDesc(matchId);
    }

    @Transactional
    public MatchComment addComment(UUID matchId, UUID userId, String content) {
        Match match = matchRepository.findById(matchId)
                .orElseThrow(() -> new RuntimeException("Match not found"));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        MatchComment comment = MatchComment.builder()
                .match(match)
                .user(user)
                .content(content)
                .build();

        return repository.save(comment);
    }

    @Transactional
    public void deleteComment(UUID id, UUID userId) {
        MatchComment comment = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Comment not found"));
        
        if (!comment.getUser().getId().equals(userId)) {
            throw new RuntimeException("Unauthorized to delete this comment");
        }
        
        repository.delete(comment);
    }
}
