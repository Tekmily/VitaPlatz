package com.vitaplatz.notification.controller;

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
    public List<NotificationEntity> getUserNotifications(@PathVariable UUID userId) {
        return notificationService.getUserNotifications(userId);
    }

    @PatchMapping("/{id}/read")
    public void markAsRead(@PathVariable UUID id) {
        notificationService.markAsRead(id);
    }
}
