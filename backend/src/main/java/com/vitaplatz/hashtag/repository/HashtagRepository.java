package com.vitaplatz.hashtag.repository;

import com.vitaplatz.hashtag.entity.HashtagEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface HashtagRepository extends JpaRepository<HashtagEntity, UUID> {
    Optional<HashtagEntity> findByName(String name);
}
