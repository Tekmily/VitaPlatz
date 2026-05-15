package com.vitaplatz.backend.repository;

import com.vitaplatz.backend.domain.PollOption;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface PollOptionRepository extends JpaRepository<PollOption, UUID> {
}
