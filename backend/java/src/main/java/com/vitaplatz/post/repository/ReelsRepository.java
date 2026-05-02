package com.vitaplatz.post.repository;

import com.vitaplatz.post.entity.ReelsEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface ReelsRepository extends JpaRepository<ReelsEntity, UUID> {
}
