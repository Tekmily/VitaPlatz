package com.vitaplatz.field.entity;

import com.vitaplatz.common.entity.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@Entity
@Table(name = "courts")
public class CourtEntity extends BaseEntity {

    @Column(nullable = false)
    private String name;

    @Column(name = "location_name")
    private String locationName;

    private Double latitude;
    private Double longitude;

    @Column(name = "price_per_hour")
    private BigDecimal pricePerHour;

    private String type; // 'football', 'basketball', 'tennis'

    @Column(name = "image_url")
    private String imageUrl;

    private Double rating;
}
