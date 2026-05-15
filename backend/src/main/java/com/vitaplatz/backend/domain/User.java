package com.vitaplatz.backend.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "users")
public class User implements UserDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    private String name;

    @Column(unique = true)
    private String email;

    @ToString.Exclude
    private String password;

    private String role; // e.g., ROLE_USER, ROLE_ADMIN

    private String profileImage;

    private String city;
    private String level;
    
    @Column(name = "preferred_sport")
    private String preferredSport;

    @Column(name = "sport_role")
    private String sportRole;
    
    private String bio;

    @Column(name = "membership_tier")
    private String membershipTier;

    @Column(name = "payment_status")
    private String paymentStatus;

    @Column(name = "vtcoin_balance")
    private Double vtcoinBalance;

    @Column(name = "is_private", nullable = false)
    private boolean isPrivate = false;

    @Column(name = "searching_for_teammates")
    private boolean searchingForTeammates = false;

    @Column(name = "searching_until")
    private java.time.LocalDateTime searchingUntil;

    @Column(name = "latitude")
    private Double latitude;

    @Column(name = "longitude")
    private Double longitude;

    @Column(name = "last_active_at")
    private java.time.LocalDateTime lastActiveAt = java.time.LocalDateTime.now();

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    private java.util.List<TeammatePreference> teammatePreferences;

    @ManyToMany
    @JoinTable(
        name = "user_followers",
        joinColumns = @JoinColumn(name = "following_id"),
        inverseJoinColumns = @JoinColumn(name = "follower_id")
    )
    @com.fasterxml.jackson.annotation.JsonIgnore
    private java.util.Set<User> followers;

    @ManyToMany(mappedBy = "followers")
    @com.fasterxml.jackson.annotation.JsonIgnore
    private java.util.Set<User> following;

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority(role));
    }

    @Override
    public String getUsername() {
        return email;
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true;
    }
}
