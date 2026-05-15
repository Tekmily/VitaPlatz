package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.*;
import com.vitaplatz.backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PollService {

    private final PollRepository pollRepository;
    private final PollOptionRepository pollOptionRepository;
    private final PollVoteRepository pollVoteRepository;

    @Transactional(readOnly = true)
    public List<Poll> getMatchPolls(UUID matchId) {
        return pollRepository.findByMatchId(matchId);
    }

    @Transactional
    public void vote(UUID userId, UUID pollId, UUID optionId) {
        if (pollVoteRepository.existsByPollIdAndUserId(pollId, userId)) {
            throw new RuntimeException("User already voted");
        }
        
        Poll poll = pollRepository.findById(pollId).orElseThrow();
        PollOption option = pollOptionRepository.findById(optionId).orElseThrow();
        
        PollVote vote = PollVote.builder()
                .poll(poll)
                .option(option)
                .userId(userId)
                .build();
        
        pollVoteRepository.save(vote);
    }
}
