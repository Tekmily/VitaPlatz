package com.vitaplatz.backend.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "matches")
public class Match {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;
    
    private String sport;
    private String status; // SCHEDULED, COMPLETED, LIVE
    private String score;
    private LocalDateTime startTime;

    @ManyToOne
    private User playerOne;
    
    @ManyToOne
    private User playerTwo;

    @ManyToOne
    private Court court;
}
