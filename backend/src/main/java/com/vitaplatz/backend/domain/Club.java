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
@Table(name = "clubs")
public class Club {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;
    private String name;
    private String description;
    
    @Column(name = "city")
    private String location;
    
    @Column(name = "logo_url")
    private String logoUrl;
    
    private Double rating;

    @Column(name = "is_private", nullable = false)
    private boolean isPrivate = false;
}
