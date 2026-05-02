package com.vitaplatz.post.repository;

import com.vitaplatz.post.entity.StoriesEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface StoriesRepository extends JpaRepository<StoriesEntity, UUID> {
    List<StoriesEntity> findByUserId(UUID userId);
}
