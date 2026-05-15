package com.vitaplatz.backend.repository;

import com.vitaplatz.backend.domain.FollowRequest;
import com.vitaplatz.backend.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface FollowRequestRepository extends JpaRepository<FollowRequest, UUID> {
    List<FollowRequest> findByTargetAndStatus(User target, FollowRequest.Status status);
    List<FollowRequest> findByRequesterAndStatus(User requester, FollowRequest.Status status);
    Optional<FollowRequest> findByRequesterAndTargetAndStatus(User requester, User target, FollowRequest.Status status);
    Optional<FollowRequest> findByRequesterAndTarget(User requester, User target);
}
