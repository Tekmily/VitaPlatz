package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.Notification;
import com.vitaplatz.backend.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NotificationService {
    private final NotificationRepository repository;

    @Transactional(readOnly = true)
    public List<Notification> getNotificationsForUser(UUID userId) {
        return repository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    @Transactional
    public void markAsRead(UUID id) {
        repository.findById(id).ifPresent(n -> {
            n.setIsRead(true);
            repository.save(n);
        });
    }

    @Transactional
    public Notification sendNotification(Notification notification) {
        return repository.save(notification);
    }
}
