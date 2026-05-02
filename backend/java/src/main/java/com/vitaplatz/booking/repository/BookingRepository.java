package com.vitaplatz.booking.repository;

import com.vitaplatz.booking.entity.BookingEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface BookingRepository extends JpaRepository<BookingEntity, UUID> {
    List<BookingEntity> findByUserIdOrderByStartTimeDesc(UUID userId);
    List<BookingEntity> findByCourtIdOrderByStartTimeDesc(UUID courtId);
}
