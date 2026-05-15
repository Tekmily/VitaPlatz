package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.Club;
import com.vitaplatz.backend.domain.ClubMembership;
import com.vitaplatz.backend.domain.User;
import com.vitaplatz.backend.repository.ClubRepository;
import com.vitaplatz.backend.repository.ClubMembershipRepository;
import com.vitaplatz.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.UUID;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ClubService {
    private final ClubRepository repository;
    private final ClubMembershipRepository membershipRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public List<Club> findAll() {
        return repository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<Club> findById(UUID id) {
        return repository.findById(id);
    }

    @Transactional
    public String requestMembership(UUID clubId, UUID userId) {
        Club club = repository.findById(clubId)
            .orElseThrow(() -> new RuntimeException("Club not found"));
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));

        Optional<ClubMembership> existing = membershipRepository.findByUserAndClub(user, club);
        if (existing.isPresent()) {
            if (existing.get().getStatus() == ClubMembership.Status.REJECTED) {
                existing.get().setStatus(ClubMembership.Status.PENDING);
                membershipRepository.save(existing.get());
                return "Membership request sent";
            }
            return "Request already exists";
        }

        ClubMembership.Status status = club.isPrivate() ? ClubMembership.Status.PENDING : ClubMembership.Status.APPROVED;
        
        ClubMembership membership = ClubMembership.builder()
            .club(club)
            .user(user)
            .status(status)
            .role("PLAYER")
            .build();
            
        membershipRepository.save(membership);
        return status == ClubMembership.Status.PENDING ? "Membership request sent" : "Joined successfully";
    }

    @Transactional
    public void leaveMembership(UUID clubId, UUID userId) {
        Club club = repository.findById(clubId)
            .orElseThrow(() -> new RuntimeException("Club not found"));
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        membershipRepository.findByUserAndClub(user, club).ifPresent(membershipRepository::delete);
    }

    @Transactional
    public Club save(Club club) {
        return repository.save(club);
    }

    @Transactional
    public void delete(UUID id) {
        repository.deleteById(id);
    }
}
