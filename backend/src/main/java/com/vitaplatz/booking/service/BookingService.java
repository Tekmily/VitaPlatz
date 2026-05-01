package com.vitaplatz.booking.service;

import com.vitaplatz.booking.entity.BookingEntity;
import com.vitaplatz.booking.repository.BookingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;

    @Transactional
    public BookingEntity createBooking(BookingEntity booking) {
        // Unique Constraint (unique_booking_slot) veritabanı seviyesinde zaten çalışacak,
        // ancak transactional olarak burada kontrol etmek daha güvenli.
        if (bookingRepository.existsByFieldIdAndDateAndTimeSlotAndPosition(
                booking.getField().getId(),
                booking.getDate(),
                booking.getTimeSlot(),
                booking.getPosition())) {
            throw new RuntimeException("Bu saat ve pozisyon için halihazırda bir rezervasyon bulunmaktadır.");
        }
        return bookingRepository.save(booking);
    }
}
