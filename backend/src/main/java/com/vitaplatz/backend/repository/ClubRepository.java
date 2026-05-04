package com.vitaplatz.backend.repository;

import com.vitaplatz.backend.domain.Club;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface ClubRepository extends JpaRepository<Club, UUID> {
    List<Club> findByNameContainingIgnoreCase(String name);
}
