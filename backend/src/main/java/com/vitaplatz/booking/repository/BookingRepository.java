package com.vitaplatz.booking.repository;

import com.vitaplatz.booking.entity.BookingEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.UUID;

@Repository
public interface BookingRepository extends JpaRepository<BookingEntity, UUID> {
    boolean existsByFieldIdAndDateAndTimeSlotAndPosition(
            UUID fieldId,
            LocalDate date,
            String timeSlot,
            String position
    );
}
