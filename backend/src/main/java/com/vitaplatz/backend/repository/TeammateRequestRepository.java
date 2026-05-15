package com.vitaplatz.backend.repository;

import com.vitaplatz.backend.domain.TeammateRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface TeammateRequestRepository extends JpaRepository<TeammateRequest, UUID> {
}
