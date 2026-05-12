package com.vitaplatz.backend.domain;

import jakarta.persistence.*;
import lombok.*;
import java.util.UUID;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "fan_rooms")
public class FanRoom {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @OneToOne
    @JoinColumn(name = "match_id")
    private Match match;

    @OneToMany(mappedBy = "fanRoom", cascade = CascadeType.ALL)
    private List<FanMessage> messages;
}
