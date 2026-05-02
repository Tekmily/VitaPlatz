package com.vitaplatz.post.service;

import com.vitaplatz.post.entity.PostEntity;
import com.vitaplatz.post.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PostRepositoryService {
    private final PostRepository postRepository;

    public List<PostEntity> getAllPosts() {
        return postRepository.findAll();
    }

    public List<PostEntity> getPostsByUserId(UUID userId) {
        return postRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public PostEntity createPost(PostEntity post) {
        return postRepository.save(post);
    }
}
