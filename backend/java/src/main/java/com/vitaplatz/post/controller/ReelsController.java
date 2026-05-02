package com.vitaplatz.post.controller;

import com.vitaplatz.post.entity.ReelsEntity;
import com.vitaplatz.post.service.ReelsService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/reels")
@RequiredArgsConstructor
public class ReelsController {
    private final ReelsService reelsService;

    @GetMapping
    public List<ReelsEntity> getAllReels() {
        return reelsService.getAllReels();
    }
}
