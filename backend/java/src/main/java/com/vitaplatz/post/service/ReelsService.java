package com.vitaplatz.post.service;

import com.vitaplatz.post.entity.ReelsEntity;
import com.vitaplatz.post.repository.ReelsRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ReelsService {
    private final ReelsRepository reelsRepository;

    public List<ReelsEntity> getAllReels() {
        return reelsRepository.findAll();
    }
}
