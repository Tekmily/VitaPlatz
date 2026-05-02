package com.vitaplatz.post.entity;

import com.vitaplatz.auth.entity.UserEntity;
import com.vitaplatz.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@Entity
@Table(name = "stories")
public class StoriesEntity extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private UserEntity user;

    @Column(name = "media_url", nullable = false)
    private String mediaUrl;

    @Column(name = "media_type")
    private String mediaType; // IMAGE, VIDEO

    @Column(name = "expires_at")
    private LocalDateTime expiresAt;
}
