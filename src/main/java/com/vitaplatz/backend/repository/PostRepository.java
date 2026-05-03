package com.vitaplatz.backend.repository;

import com.vitaplatz.backend.domain.Post;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface PostRepository extends JpaRepository<Post, UUID> {
}
