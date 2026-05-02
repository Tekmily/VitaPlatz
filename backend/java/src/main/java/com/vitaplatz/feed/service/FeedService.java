package com.vitaplatz.feed.service;

import com.vitaplatz.post.dto.PostResponse;
import com.vitaplatz.post.entity.PostEntity;
import com.vitaplatz.post.repository.PostRepository;
import com.vitaplatz.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FeedService {

    private final PostRepository postRepository;
    // UserRepository daha sonra takip sitemi için kullanılacak

    public List<PostResponse> getFeed(UUID userId) {
        // Şu an sadece tüm postları getiriyoruz.
        // İleride Feed algoritması buraya eklenecek.
        return postRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private PostResponse mapToResponse(PostEntity post) {
        return PostResponse.builder()
                .id(post.getId())
                .authorId(post.getAuthor().getId())
                .authorName(post.getAuthor().getDisplayName())
                .content(post.getContent())
                .mediaUrl(post.getMediaUrl())
                .mediaType(post.getMediaType())
                .likesCount(post.getLikesCount())
                .commentsCount(post.getCommentsCount())
                .createdAt(post.getCreatedAt())
                .build();
    }
}
