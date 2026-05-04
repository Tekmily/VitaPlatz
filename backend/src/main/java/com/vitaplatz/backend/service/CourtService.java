package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.Court;
import com.vitaplatz.backend.repository.CourtRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.UUID;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CourtService {
    private final CourtRepository repository;

    @Transactional(readOnly = true)
    public List<Court> findAll() {
        return repository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<Court> findById(UUID id) {
        return repository.findById(id);
    }

    @Transactional
    public Court save(Court court) {
        return repository.save(court);
    }

    @Transactional
    public void delete(UUID id) {
        repository.deleteById(id);
    }
}
