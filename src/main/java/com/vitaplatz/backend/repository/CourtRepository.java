package com.vitaplatz.backend.repository;

import com.vitaplatz.backend.domain.Court;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface CourtRepository extends JpaRepository<Court, UUID> {
}
