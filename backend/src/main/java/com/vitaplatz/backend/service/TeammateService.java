package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.TeammateRequest;
import com.vitaplatz.backend.repository.TeammateRequestRepository;
import com.vitaplatz.backend.domain.User;
import com.vitaplatz.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TeammateService {

    private final UserRepository userRepository;
    private final TeammateRequestRepository requestRepository;

    @Transactional(readOnly = true)
    public List<User> findTeammates(String branch, String level, String role, Double userLat, Double userLon) {
        if (userLat != null && userLon != null) {
            return userRepository.findTeammatesSortedByDistance(branch, level, role, userLat, userLon, LocalDateTime.now());
        }
        return userRepository.findTeammatesByBranchAndLevelSortedByActivity(branch, level, role, LocalDateTime.now());
    }

    @Transactional
    public void sendRequest(UUID senderId, UUID receiverId, String type) {
        User sender = userRepository.findById(senderId).orElseThrow();
        User receiver = userRepository.findById(receiverId).orElseThrow();
        
        TeammateRequest request = TeammateRequest.builder()
                .sender(sender)
                .receiver(receiver)
                .requestType(type)
                .status("PENDING")
                .build();
        requestRepository.save(request);
    }

    @Transactional
    public void updateTeammateStatus(UUID userId, boolean active) {
        User user = userRepository.findById(userId).orElseThrow();
        user.setSearchingForTeammates(active);
        user.setSearchingUntil(active ? LocalDateTime.now().plusHours(24) : null);
        userRepository.save(user);
    }
}
