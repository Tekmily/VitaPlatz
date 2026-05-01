package com.vitaplatz.post.entity;

import com.vitaplatz.common.entity.BaseEntity;
import com.vitaplatz.auth.entity.UserEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@Entity
@Table(name = "stories")
public class StoriesEntity extends BaseEntity {

    @Column(nullable = false)
    private String mediaUrl;

    private String thumbnailUrl;
    
    @Column(nullable = false)
    private LocalDateTime expiresAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "author_id", nullable = false)
    private UserEntity author;
}
