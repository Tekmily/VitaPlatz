package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.Match;
import com.vitaplatz.backend.repository.MatchRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.UUID;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class MatchService {
    private final MatchRepository repository;

    @Transactional(readOnly = true)
    public List<Match> findAll() {
        return repository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<Match> findById(UUID id) {
        return repository.findById(id);
    }

    @Transactional(readOnly = true)
    public List<Match> findByCity(String city) {
        return repository.findByCity(city);
    }

    @Transactional
    public Match save(Match match) {
        return repository.save(match);
    }

    @Transactional
    public void delete(UUID id) {
        repository.deleteById(id);
    }
}
