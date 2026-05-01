package com.vitaplatz.booking.entity;

import com.vitaplatz.common.entity.BaseEntity;
import com.vitaplatz.field.entity.FieldEntity;
import com.vitaplatz.auth.entity.UserEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
@Entity
@Table(name = "bookings", uniqueConstraints = {
    @UniqueConstraint(name = "unique_booking_slot", columnNames = {"field_id", "date", "time_slot", "position"})
})
public class BookingEntity extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "field_id", nullable = false)
    private FieldEntity field;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private UserEntity user;

    @Column(nullable = false)
    private LocalDate date;

    @Column(nullable = false)
    private String timeSlot;

    @Column(nullable = false)
    private String position;
}
