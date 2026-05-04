package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.Trainer;
import com.vitaplatz.backend.repository.TrainerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TrainerService {

    private final TrainerRepository repository;

    @Transactional(readOnly = true)
    public List<Trainer> findAll() {
        return repository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<Trainer> findById(UUID id) {
        return repository.findById(id);
    }

    @Transactional(readOnly = true)
    public Optional<Trainer> findByUserId(UUID userId) {
        return repository.findByUserId(userId);
    }

    @Transactional
    public Trainer save(Trainer trainer) {
        return repository.save(trainer);
    }

    @Transactional
    public void delete(UUID id) {
        repository.deleteById(id);
    }
}
