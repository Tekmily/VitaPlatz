package com.vitaplatz.backend.repository;

import com.vitaplatz.backend.domain.Club;
import com.vitaplatz.backend.domain.ClubMembership;
import com.vitaplatz.backend.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ClubMembershipRepository extends JpaRepository<ClubMembership, UUID> {
    List<ClubMembership> findByClubAndStatus(Club club, ClubMembership.Status status);
    List<ClubMembership> findByUser(User user);
    Optional<ClubMembership> findByUserAndClub(User user, Club club);
}
