package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.Club;
import com.vitaplatz.backend.repository.ClubRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ClubService {
    private final ClubRepository repository;

    @Transactional(readOnly = true)
    public List<Club> findAll() {
        return repository.findAll();
    }
}
