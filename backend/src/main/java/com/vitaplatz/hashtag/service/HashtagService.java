package com.vitaplatz.hashtag.service;

import com.vitaplatz.hashtag.entity.HashtagEntity;
import com.vitaplatz.hashtag.repository.HashtagRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import org.springframework.data.domain.Sort;
import java.util.List;

@Service
@RequiredArgsConstructor
public class HashtagService {

    private final HashtagRepository hashtagRepository;

    public List<HashtagEntity> getTrendingHashtags() {
        return hashtagRepository.findAll(Sort.by(Sort.Direction.DESC, "usageCount"));
    }

    public void incrementUsage(String name) {
        hashtagRepository.findByName(name).ifPresent(h -> {
            h.setUsageCount(h.getUsageCount() + 1);
            hashtagRepository.save(h);
        });
    }
}
