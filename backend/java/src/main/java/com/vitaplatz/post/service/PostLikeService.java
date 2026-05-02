package com.vitaplatz.post.service;

import com.vitaplatz.auth.entity.UserEntity;
import com.vitaplatz.post.entity.PostEntity;
import com.vitaplatz.post.entity.PostLikeEntity;
import com.vitaplatz.post.repository.PostLikeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PostLikeService {
    private final PostLikeRepository postLikeRepository;

    @Transactional
    public void likePost(UserEntity user, PostEntity post) {
        if (postLikeRepository.existsByPostIdAndUserId(post.getId(), user.getId())) {
            return;
        }
        PostLikeEntity like = new PostLikeEntity();
        like.setUser(user);
        like.setPost(post);
        postLikeRepository.save(like);
    }

    @Transactional
    public void unlikePost(UUID postId, UUID userId) {
        postLikeRepository.deleteByPostIdAndUserId(postId, userId);
    }

    public boolean hasLiked(UUID postId, UUID userId) {
        return postLikeRepository.existsByPostIdAndUserId(postId, userId);
    }
}
