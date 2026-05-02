package com.vitaplatz.post.service;

import com.vitaplatz.post.entity.StoriesEntity;
import com.vitaplatz.post.repository.StoriesRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class StoriesService {
    private final StoriesRepository storiesRepository;

    public List<StoriesEntity> getAllStories() {
        return storiesRepository.findAll();
    }

    public List<StoriesEntity> getStoriesByUserId(UUID userId) {
        return storiesRepository.findByUserId(userId);
    }
}
