package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.Booking;
import com.vitaplatz.backend.repository.BookingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class BookingService {
    private final BookingRepository repository;

    @Transactional(readOnly = true)
    public List<Booking> findAll() {
        return repository.findAll();
    }

    @Transactional(readOnly = true)
    public List<Booking> findByUserId(UUID userId) {
        return repository.findByUserId(userId);
    }

    @Transactional
    public Booking save(Booking booking) {
        return repository.save(booking);
    }

    @Transactional
    public void cancel(UUID id) {
        repository.findById(id).ifPresent(booking -> {
            booking.setStatus("CANCELLED");
            repository.save(booking);
        });
    }
}
