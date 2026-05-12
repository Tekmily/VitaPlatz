package com.vitaplatz.backend.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import java.util.UUID;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "courts")
public class Court {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "club_id")
    private Club club;

    private String name;
    private String location;
    private Double lat;
    private Double lng;

    @Column(name = "price_per_hour")
    private Double price;
    
    private String currency;
    private Double rating;
    private Integer occupancy;
    private String sport;
    private String description;
    
    @Column(name = "max_players")
    private Integer maxPlayers;
    
    @Column(name = "slot_duration")
    private Integer slotDuration;
    
    @Column(name = "price_per_position")
    private Double pricePerPosition;
    
    @Column(name = "is_fully_booked_today")
    private Boolean isFullyBookedToday;

    @Column(name = "image_url")
    private String imageUrl;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "positions", columnDefinition = "jsonb")
    private Map<String, Object> positions;
}
