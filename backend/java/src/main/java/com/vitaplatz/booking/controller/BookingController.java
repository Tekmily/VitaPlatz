package com.vitaplatz.booking.controller;

import com.vitaplatz.booking.entity.BookingEntity;
import com.vitaplatz.booking.service.BookingService;
import com.vitaplatz.common.dto.CommonResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/bookings")
@RequiredArgsConstructor
public class BookingController {
    private final BookingService bookingService;

    @GetMapping("/user/{userId}")
    public CommonResponse<List<BookingEntity>> getUserBookings(@PathVariable UUID userId) {
        return CommonResponse.success(bookingService.getUserBookings(userId));
    }

    @GetMapping("/court/{courtId}")
    public CommonResponse<List<BookingEntity>> getCourtBookings(@PathVariable UUID courtId) {
        return CommonResponse.success(bookingService.getCourtBookings(courtId));
    }

    @PostMapping
    public CommonResponse<BookingEntity> createBooking(@RequestBody BookingEntity booking) {
        return CommonResponse.success(bookingService.createBooking(booking));
    }

    @PatchMapping("/{id}/status")
    public CommonResponse<BookingEntity> updateStatus(@PathVariable UUID id, @RequestParam String status) {
        return CommonResponse.success(bookingService.updateStatus(id, status));
    }
}
