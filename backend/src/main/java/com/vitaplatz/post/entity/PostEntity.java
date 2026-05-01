package com.vitaplatz.post.entity;

import com.vitaplatz.auth.entity.UserEntity;
import com.vitaplatz.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "posts")
public class PostEntity extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "author_id", nullable = false)
    private UserEntity author;

    @Column(nullable = false)
    private String contentType;

    @Column(columnDefinition = "TEXT")
    private String textContent;

    @Column
    private String mediaUrl;
}
