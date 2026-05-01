package com.vitaplatz.booking.controller;

import com.vitaplatz.booking.entity.BookingEntity;
import com.vitaplatz.booking.service.BookingService;
import com.vitaplatz.common.response.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @PostMapping
    public ResponseEntity<ApiResponse<BookingEntity>> createBooking(@RequestBody BookingEntity booking) {
        return ResponseEntity.ok(ApiResponse.success(bookingService.createBooking(booking)));
    }
}
