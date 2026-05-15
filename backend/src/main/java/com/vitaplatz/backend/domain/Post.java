package com.vitaplatz.backend.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "posts")
public class Post {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(columnDefinition = "TEXT")
    private String content;

    @Column(name = "media_url", length = 1000)
    private String mediaUrl;

    @Column(name = "media_type")
    private String mediaType; // IMAGE, VIDEO

    @Column(name = "post_type")
    private String type; // POST, STORY, REEL, POLL, CARD

    private String visibility; // PUBLIC, FOLLOWERS, PRIVATE

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id")
    private User user;

    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @Column(name = "expires_at")
    private LocalDateTime expiresAt; // For stories

    private Integer likes;
    private Integer shares;
    private Integer reposts;
    private Integer views;

    @Column(columnDefinition = "text[]")
    private String[] hashtags;
    
    // Simple way to store poll options (could also be a related entity)
    @Column(name = "poll_options", columnDefinition = "TEXT")
    private String pollOptionsJson;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        if (likes == null) likes = 0;
        if (shares == null) shares = 0;
        if (reposts == null) reposts = 0;
        if (views == null) views = 0;
        
        // Auto-expire stories 24 hours after creation
        if ("story".equalsIgnoreCase(type) && expiresAt == null) {
            expiresAt = createdAt.plusHours(24);
        }
    }
}
