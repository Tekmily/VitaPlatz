package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.Tournament;
import com.vitaplatz.backend.repository.TournamentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.UUID;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class TournamentService {
    private final TournamentRepository repository;
    private final com.vitaplatz.backend.repository.UserRepository userRepository;

    @Transactional(readOnly = true)
    public List<Tournament> findAll() {
        return repository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<Tournament> findById(UUID id) {
        return repository.findById(id);
    }

    @Transactional
    public Tournament save(Tournament tournament) {
        return repository.save(tournament);
    }

    @Transactional
    public void registerForTournament(UUID tournamentId, UUID userId) {
        Tournament tournament = repository.findById(tournamentId)
            .orElseThrow(() -> new RuntimeException("Tournament not found"));
        
        if (tournament.getParticipants().size() >= tournament.getMaxParticipants()) {
            throw new RuntimeException("Tournament is full");
        }
        
        com.vitaplatz.backend.domain.User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));

        tournament.getParticipants().add(user);
        repository.save(tournament);
    }
}
