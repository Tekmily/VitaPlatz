package com.vitaplatz.backend.repository;

import com.vitaplatz.backend.domain.TeammatePreference;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface TeammatePreferenceRepository extends JpaRepository<TeammatePreference, UUID> {
}
