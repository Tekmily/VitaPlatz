package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.FollowRequest;
import com.vitaplatz.backend.domain.User;
import com.vitaplatz.backend.domain.TeammatePreference;
import com.vitaplatz.backend.repository.FollowRequestRepository;
import com.vitaplatz.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository repository;
    private final FollowRequestRepository followRequestRepository;

    @Transactional(readOnly = true)
    public List<User> findAll() {
        return repository.findAll();
    }

    @Transactional(readOnly = true)
    public User findById(UUID id) {
        return repository.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Transactional
    public User updateUser(UUID id, Map<String, Object> updates) {
        User user = findById(id);
        
        if (updates.containsKey("name")) user.setName((String) updates.get("name"));
        if (updates.containsKey("city")) user.setCity((String) updates.get("city"));
        if (updates.containsKey("bio")) user.setBio((String) updates.get("bio"));
        if (updates.containsKey("profileImage")) user.setProfileImage((String) updates.get("profileImage"));
        if (updates.containsKey("preferredSport")) user.setPreferredSport((String) updates.get("preferredSport"));
        if (updates.containsKey("searchingForTeammates")) {
            user.setSearchingForTeammates((Boolean) updates.get("searchingForTeammates"));
        }
        
        // Handle lookingForMates array manually if passed
        if (updates.containsKey("lookingForMates")) {
            List<Map<String, Object>> lookingForMates = (List<Map<String, Object>>) updates.get("lookingForMates");
            
            // Clear old preferences or update existing
            user.getTeammatePreferences().clear();
            
            for (Map<String, Object> pref : lookingForMates) {
                user.getTeammatePreferences().add(TeammatePreference.builder()
                        .user(user)
                        .branchId((String) pref.get("branch"))
                        .searchingForTeammates((Boolean) pref.get("isEnabled"))
                        .build());
            }
        }
        
        return repository.save(user);
    }

    @Transactional(readOnly = true)
    public User findByEmail(String email) {
        return repository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Transactional
    public void togglePrivacy(UUID userId) {
        User user = findById(userId);
        user.setPrivate(!user.isPrivate());
        repository.save(user);
    }

    @Transactional
    public String followUser(UUID followerId, UUID targetId) {
        if (followerId.equals(targetId)) return "Cannot follow yourself";
        User follower = findById(followerId);
        User target = findById(targetId);
        
        if (target.isPrivate()) {
            Optional<FollowRequest> existingReq = followRequestRepository.findByRequesterAndTarget(follower, target);
            if (existingReq.isPresent()) {
                if(existingReq.get().getStatus() == FollowRequest.Status.REJECTED) {
                    existingReq.get().setStatus(FollowRequest.Status.PENDING);
                    followRequestRepository.save(existingReq.get());
                    return "Follow request sent";
                }
                return "Request already exists";
            }
            FollowRequest request = FollowRequest.Builder().requester(follower).target(target).status(FollowRequest.Status.PENDING).build();
            followRequestRepository.save(request);
            return "Follow request sent";
        } else {
            target.getFollowers().add(follower);
            repository.save(target);
            return "Followed successfully";
        }
    }

    @Transactional
    public void unfollowUser(UUID followerId, UUID targetId) {
        User target = findById(targetId);
        target.getFollowers().removeIf(u -> u.getId().equals(followerId));
        repository.save(target);

        // Also remove any pending request if unfollow is clicked
        User follower = findById(followerId);
        Optional<FollowRequest> existingReq = followRequestRepository.findByRequesterAndTarget(follower, target);
        existingReq.ifPresent(followRequestRepository::delete);
    }

    @Transactional(readOnly = true)
    public List<FollowRequest> getPendingFollowRequests(UUID userId) {
        User target = findById(userId);
        return followRequestRepository.findByTargetAndStatus(target, FollowRequest.Status.PENDING);
    }

    @Transactional(readOnly = true)
    public List<FollowRequest> getSentFollowRequests(UUID userId) {
        User requester = findById(userId);
        return followRequestRepository.findByRequesterAndStatus(requester, FollowRequest.Status.PENDING);
    }

    @Transactional
    public void respondToFollowRequest(UUID userId, UUID requestId, boolean accept) {
        FollowRequest request = followRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Follow request not found"));
        
        if (!request.getTarget().getId().equals(userId)) {
            throw new RuntimeException("Unauthorized to respond to this request");
        }

        if (accept) {
            request.setStatus(FollowRequest.Status.APPROVED);
            User target = request.getTarget();
            target.getFollowers().add(request.getRequester());
            repository.save(target);
        } else {
            request.setStatus(FollowRequest.Status.REJECTED);
        }
        followRequestRepository.save(request);
    }
}
