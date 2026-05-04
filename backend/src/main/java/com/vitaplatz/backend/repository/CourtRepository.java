package com.vitaplatz.backend.repository;

import com.vitaplatz.backend.domain.Court;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface CourtRepository extends JpaRepository<Court, UUID> {
    List<Court> findByNameContainingIgnoreCaseOrTypeContainingIgnoreCase(String name, String type);
}
