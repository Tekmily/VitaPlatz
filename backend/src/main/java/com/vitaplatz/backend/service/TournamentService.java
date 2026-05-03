package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.Tournament;
import com.vitaplatz.backend.repository.TournamentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TournamentService {
    private final TournamentRepository repository;

    @Transactional(readOnly = true)
    public List<Tournament> findAll() {
        return repository.findAll();
    }
}
