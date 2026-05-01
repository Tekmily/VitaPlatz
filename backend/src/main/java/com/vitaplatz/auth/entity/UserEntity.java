package com.vitaplatz.auth.entity;

import com.vitaplatz.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "users")
public class UserEntity extends BaseEntity {

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String password; // Hashlenmiş olarak saklanacak

    @Column(nullable = false)
    private String displayName;

    @Column(unique = true, nullable = false)
    private String username;

    @Enumerated(EnumType.STRING)
    private Role role;

    private boolean isVerified;
    private String avatarUrl;
}
