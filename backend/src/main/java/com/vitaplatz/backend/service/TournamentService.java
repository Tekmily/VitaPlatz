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

    @Transactional
    public Tournament generateSchedule(UUID tournamentId) {
        Tournament tournament = repository.findById(tournamentId)
            .orElseThrow(() -> new RuntimeException("Tournament not found"));
            
        List<com.vitaplatz.backend.domain.User> listP = new java.util.ArrayList<>(tournament.getParticipants());
        if (listP.size() < 2) throw new RuntimeException("Not enough participants for a schedule");
        
        List<java.util.Map<String, Object>> schedule = new java.util.ArrayList<>();
        for (int i = 0; i < listP.size(); i++) {
            for (int j = i + 1; j < listP.size(); j++) {
                java.util.Map<String, Object> match = new java.util.HashMap<>();
                match.put("id", UUID.randomUUID().toString());
                match.put("home", listP.get(i).getUsername());
                match.put("away", listP.get(j).getUsername());
                match.put("status", "SCHEDULED");
                match.put("timestamp", java.time.LocalDateTime.now().plusDays(1 + i + j).toString());
                schedule.add(match);
            }
        }
        tournament.setMatches(schedule);
        return repository.save(tournament);
    }

    @Transactional
    public void delete(UUID id) {
        repository.deleteById(id);
    }
}
