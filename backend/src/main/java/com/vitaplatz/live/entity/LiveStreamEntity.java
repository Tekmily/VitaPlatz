package com.vitaplatz.live.entity;

import com.vitaplatz.common.entity.BaseEntity;
import com.vitaplatz.auth.entity.UserEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "live_streams")
public class LiveStreamEntity extends BaseEntity {

    @Column(nullable = false)
    private String title;

    private String thumbnailUrl;
    private String streamUrl;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id", nullable = false)
    private UserEntity owner;

    private Long viewerCount = 0L;
    private String status; // LIVE, ENDED
}
