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
    public void delete(UUID id) {
        repository.deleteById(id);
    }
}
