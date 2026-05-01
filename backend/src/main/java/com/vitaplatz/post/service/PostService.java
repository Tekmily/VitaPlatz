package com.vitaplatz.post.service;

import com.vitaplatz.auth.entity.UserEntity;
import com.vitaplatz.auth.repository.UserRepository;
import com.vitaplatz.post.dto.*;
import com.vitaplatz.post.entity.PostEntity;
import com.vitaplatz.post.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PostService {

    private final PostRepository postRepository;
    private final UserRepository userRepository;

    public PostResponse createPost(UUID authorId, CreatePostRequest request) {
        UserEntity author = userRepository.findById(authorId)
                .orElseThrow(() -> new RuntimeException("Kullanıcı bulunamadı"));

        PostEntity post = new PostEntity();
        post.setAuthor(author);
        post.setContentType(request.getContentType());
        post.setTextContent(request.getTextContent());
        post.setMediaUrl(request.getMediaUrl());

        PostEntity savedPost = postRepository.save(post);

        return mapToResponse(savedPost);
    }

    public List<PostResponse> getUserPosts(UUID userId) {
        return postRepository.findByAuthorIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private PostResponse mapToResponse(PostEntity post) {
        return PostResponse.builder()
                .id(post.getId())
                .authorId(post.getAuthor().getId())
                .authorName(post.getAuthor().getDisplayName())
                .contentType(post.getContentType())
                .textContent(post.getTextContent())
                .mediaUrl(post.getMediaUrl())
                .createdAt(post.getCreatedAt())
                .build();
    }
}
