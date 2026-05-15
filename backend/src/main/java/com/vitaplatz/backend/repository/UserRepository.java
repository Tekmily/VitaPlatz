package com.vitaplatz.backend.repository;

import com.vitaplatz.backend.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.List;
import java.util.UUID;

public interface UserRepository extends JpaRepository<User, UUID> {
    Optional<User> findByEmail(String email);
    List<User> findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(String name, String email);
    
    @org.springframework.data.jpa.repository.Query("SELECT u FROM User u WHERE u.searchingForTeammates = true AND u.searchingUntil > :now")
    List<User> findAllBySearchingForTeammatesTrueAndSearchingUntilAfter(java.time.LocalDateTime now);

    @org.springframework.data.jpa.repository.Query("SELECT u FROM User u WHERE u.searchingForTeammates = true AND u.searchingUntil > :now AND (:branch = 'All' OR u.preferredSport = :branch) AND u.level = :level AND (:role IS NULL OR :role = '' OR u.sportRole = :role) ORDER BY u.lastActiveAt DESC")
    List<User> findTeammatesByBranchAndLevelSortedByActivity(@org.springframework.data.repository.query.Param("branch") String branch, 
                                                             @org.springframework.data.repository.query.Param("level") String level, 
                                                             @org.springframework.data.repository.query.Param("role") String role,
                                                             @org.springframework.data.repository.query.Param("now") java.time.LocalDateTime now);

    @org.springframework.data.jpa.repository.Query("SELECT u FROM User u WHERE u.searchingForTeammates = true AND u.searchingUntil > :now AND (:branch = 'All' OR u.preferredSport = :branch) AND u.level = :level AND (:role IS NULL OR :role = '' OR u.sportRole = :role) ORDER BY (abs(u.latitude - :lat) + abs(u.longitude - :lon)) ASC")
    List<User> findTeammatesSortedByDistance(@org.springframework.data.repository.query.Param("branch") String branch, 
                                             @org.springframework.data.repository.query.Param("level") String level,
                                             @org.springframework.data.repository.query.Param("role") String role,
                                             @org.springframework.data.repository.query.Param("lat") Double lat,
                                             @org.springframework.data.repository.query.Param("lon") Double lon,
                                             @org.springframework.data.repository.query.Param("now") java.time.LocalDateTime now);
}
