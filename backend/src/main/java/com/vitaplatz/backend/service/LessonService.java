package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.Lesson;
import com.vitaplatz.backend.repository.LessonRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class LessonService {

    private final LessonRepository repository;

    @Transactional(readOnly = true)
    public List<Lesson> findAll() {
        return repository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<Lesson> findById(UUID id) {
        return repository.findById(id);
    }

    @Transactional(readOnly = true)
    public List<Lesson> findByTrainerId(UUID trainerId) {
        return repository.findByTrainerId(trainerId);
    }

    @Transactional(readOnly = true)
    public List<Lesson> findByStudentId(UUID studentId) {
        return repository.findByStudentId(studentId);
    }

    @Transactional
    public Lesson save(Lesson lesson) {
        return repository.save(lesson);
    }

    @Transactional
    public void delete(UUID id) {
        repository.deleteById(id);
    }
}
