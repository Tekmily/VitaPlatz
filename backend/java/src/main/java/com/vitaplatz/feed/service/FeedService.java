package com.vitaplatz.feed.service;

import com.vitaplatz.post.entity.PostEntity;
import com.vitaplatz.post.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FeedService {
    private final PostRepository postRepository;

    public List<PostEntity> getGlobalFeed() {
        // Simple global feed: just all posts by date
        return postRepository.findAll();
    }
}
