package com.vitaplatz.post.entity;

import com.vitaplatz.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "reels")
public class ReelsEntity extends BaseEntity {

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String videoUrl;

    private String hlsUrl;
    
    private String thumbnailUrl;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "author_id", nullable = false)
    private com.vitaplatz.auth.entity.UserEntity author;

    private Long views = 0L;
    private Long likes = 0L;
}
