package com.vitaplatz.post.repository;

import com.vitaplatz.post.entity.PostEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface PostRepository extends JpaRepository<PostEntity, UUID> {
    List<PostEntity> findByAuthorIdOrderByCreatedAtDesc(UUID authorId);
}
