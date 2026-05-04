package com.vitaplatz.backend.repository;

import com.vitaplatz.backend.domain.Tournament;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface TournamentRepository extends JpaRepository<Tournament, UUID> {
}
