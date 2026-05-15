package com.vitaplatz.backend.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "teammate_preferences")
public class TeammatePreference {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Column(name = "branch_id")
    private String branchId;

    @Column(name = "skill_level")
    private String skillLevel;

    @Column(name = "preferred_gender")
    private String preferredGender;

    @Column(name = "preferred_age_range")
    private String preferredAgeRange;

    @Column(name = "is_active")
    private boolean isActive;

    @Column(name = "searching_for_teammates")
    private boolean searchingForTeammates;
}
