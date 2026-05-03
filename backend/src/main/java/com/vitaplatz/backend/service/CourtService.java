package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.Court;
import com.vitaplatz.backend.repository.CourtRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CourtService {
    private final CourtRepository repository;

    @Transactional(readOnly = true)
    public List<Court> findAll() {
        return repository.findAll();
    }
}
