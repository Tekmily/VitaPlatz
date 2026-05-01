package com.vitaplatz.notification.entity;

import com.vitaplatz.common.entity.BaseEntity;
import com.vitaplatz.auth.entity.UserEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "notifications")
public class NotificationEntity extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private UserEntity user;

    @Column(nullable = false)
    private String type; // FOLLOW, LIKE, COMMENT, vb.

    @Column(nullable = false)
    private String content;

    private boolean isRead = false;
}
