package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.Post;
import com.vitaplatz.backend.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PostService {

    private final PostRepository repository;

    @Transactional(readOnly = true)
    public List<Post> findAll() {
        return repository.findAll();
    }

    @Transactional
    public Post create(Post post) {
        if (post.getCreatedAt() == null) {
            post.setCreatedAt(LocalDateTime.now());
        }
        return repository.save(post);
    }

    @Transactional(readOnly = true)
    public Post findById(UUID id) {
        return repository.findById(id).orElseThrow(() -> new RuntimeException("Post not found"));
    }

    @Transactional
    public void delete(UUID id) {
        repository.deleteById(id);
    }
}
