package com.vitaplatz.field.service;

import com.vitaplatz.field.entity.CourtEntity;
import com.vitaplatz.field.repository.CourtRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CourtService {
    private final CourtRepository courtRepository;

    public List<CourtEntity> getAllCourts() {
        return courtRepository.findAll();
    }

    public List<CourtEntity> getCourtsByType(String type) {
        return courtRepository.findByType(type);
    }

    public CourtEntity getCourtById(UUID id) {
        return courtRepository.findById(id).orElseThrow(() -> new RuntimeException("Court not found"));
    }
}
