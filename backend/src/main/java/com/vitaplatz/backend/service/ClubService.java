package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.Club;
import com.vitaplatz.backend.repository.ClubRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.UUID;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ClubService {
    private final ClubRepository repository;

    @Transactional(readOnly = true)
    public List<Club> findAll() {
        return repository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<Club> findById(UUID id) {
        return repository.findById(id);
    }

    @Transactional
    public Club save(Club club) {
        return repository.save(club);
    }

    @Transactional
    public void delete(UUID id) {
        repository.deleteById(id);
    }
}
