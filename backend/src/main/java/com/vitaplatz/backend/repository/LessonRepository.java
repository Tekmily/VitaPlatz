package com.vitaplatz.backend.repository;

import com.vitaplatz.backend.domain.Lesson;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface LessonRepository extends JpaRepository<Lesson, UUID> {
    List<Lesson> findByTrainerId(UUID trainerId);
    List<Lesson> findByStudentId(UUID studentId);
}
