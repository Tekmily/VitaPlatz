package com.vitaplatz.notification.controller;

import com.vitaplatz.common.dto.CommonResponse;
import com.vitaplatz.notification.entity.NotificationEntity;
import com.vitaplatz.notification.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/notifications")
@RequiredArgsConstructor
public class NotificationController {
    private final NotificationService notificationService;

    @GetMapping("/user/{userId}")
    public CommonResponse<List<NotificationEntity>> getUserNotifications(@PathVariable UUID userId) {
        return CommonResponse.success(notificationService.getUserNotifications(userId));
    }

    @PatchMapping("/{id}/read")
    public CommonResponse<Void> markAsRead(@PathVariable UUID id) {
        notificationService.markAsRead(id);
        return CommonResponse.success(null);
    }
}
