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

    @Column(nullable = false, unique = true)
    private String username;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    private String name;

    @Column(length = 1000)
    private String bio;

    private String avatar;

    @Column(name = "is_pro")
    private boolean isPro = false;

    private Integer level = 1;

    private Integer points = 0;

    private String role = "USER"; // USER, ADMIN, OWNER, etc.
}
