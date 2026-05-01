package com.vitaplatz.user.entity;

import com.vitaplatz.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
@Entity
@Table(name = "profiles")
public class ProfileEntity extends BaseEntity {

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false)
    private com.vitaplatz.auth.entity.UserEntity user;

    private String bio;
    private String location;
    private String avatarUrl;
    private String coverImageUrl;
    private String status; // Online, Away, vb.
}
