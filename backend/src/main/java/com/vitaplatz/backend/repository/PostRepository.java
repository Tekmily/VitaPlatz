package com.vitaplatz.backend.repository;

import com.vitaplatz.backend.domain.Post;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface PostRepository extends JpaRepository<Post, UUID> {
    List<Post> findAllByOrderByCreatedAtDesc();
    
    Page<Post> findAllByOrderByCreatedAtDesc(Pageable pageable);

    // Fetch Feed (exclude stories, limit to post/reel/poll)
    @Query("SELECT p FROM Post p WHERE p.type IN ('post', 'reel', 'poll', 'card') ORDER BY p.createdAt DESC")
    Page<Post> findFeedPosts(Pageable pageable);

    // Fetch Active Stories (type is 'story', expiresAt > now)
    @Query("SELECT p FROM Post p WHERE p.type = 'story' AND p.expiresAt > :now ORDER BY p.createdAt ASC")
    List<Post> findActiveStories(@Param("now") LocalDateTime now);
    
    // Fetch user's active story count (for hasStory flag if needed)
    @Query("SELECT COUNT(p) > 0 FROM Post p WHERE p.type = 'story' AND p.user.id = :userId AND p.expiresAt > :now")
    boolean hasActiveStory(@Param("userId") UUID userId, @Param("now") LocalDateTime now);
}
