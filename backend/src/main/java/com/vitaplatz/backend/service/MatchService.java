package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.Match;
import com.vitaplatz.backend.repository.MatchRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MatchService {
    private final MatchRepository repository;

    @Transactional(readOnly = true)
    public List<Match> findAll() {
        return repository.findAll();
    }
}
