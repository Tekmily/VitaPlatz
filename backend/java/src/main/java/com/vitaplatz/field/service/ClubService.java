package com.vitaplatz.field.service;

import com.vitaplatz.field.entity.ClubEntity;
import com.vitaplatz.field.repository.ClubRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ClubService {
    private final ClubRepository clubRepository;

    public List<ClubEntity> getAllClubs() {
        return clubRepository.findAll();
    }

    public ClubEntity getClubById(UUID id) {
        return clubRepository.findById(id).orElseThrow(() -> new RuntimeException("Club not found"));
    }
}
