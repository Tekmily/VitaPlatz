package com.vitaplatz.booking.service;

import com.vitaplatz.booking.entity.BookingEntity;
import com.vitaplatz.booking.repository.BookingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class BookingService {
    private final BookingRepository bookingRepository;

    public List<BookingEntity> getUserBookings(UUID userId) {
        return bookingRepository.findByUserIdOrderByStartTimeDesc(userId);
    }

    public List<BookingEntity> getCourtBookings(UUID courtId) {
        return bookingRepository.findByCourtIdOrderByStartTimeDesc(courtId);
    }

    public BookingEntity createBooking(BookingEntity booking) {
        booking.setStatus("PENDING");
        return bookingRepository.save(booking);
    }

    public BookingEntity updateStatus(UUID id, String status) {
        BookingEntity booking = bookingRepository.findById(id).orElseThrow();
        booking.setStatus(status);
        return bookingRepository.save(booking);
    }
}
