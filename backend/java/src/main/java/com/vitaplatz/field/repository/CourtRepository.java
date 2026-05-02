package com.vitaplatz.field.repository;

import com.vitaplatz.field.entity.CourtEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface CourtRepository extends JpaRepository<CourtEntity, UUID> {
    List<CourtEntity> findByType(String type);
}
