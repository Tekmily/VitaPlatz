package com.vitaplatz.booking.entity;

import com.vitaplatz.auth.entity.UserEntity;
import com.vitaplatz.common.entity.BaseEntity;
import com.vitaplatz.field.entity.CourtEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@Entity
@Table(name = "bookings")
public class BookingEntity extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "court_id", nullable = false)
    private CourtEntity court;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private UserEntity user;

    @Column(name = "start_time", nullable = false)
    private LocalDateTime startTime;

    @Column(name = "end_time", nullable = false)
    private LocalDateTime endTime;

    @Column(name = "total_price")
    private BigDecimal totalPrice;

    @Column(length = 50)
    private String status; // 'pending', 'confirmed', 'cancelled'
}
