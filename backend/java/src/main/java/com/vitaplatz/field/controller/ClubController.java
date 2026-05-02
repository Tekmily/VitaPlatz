package com.vitaplatz.field.controller;

import com.vitaplatz.common.dto.CommonResponse;
import com.vitaplatz.field.entity.ClubEntity;
import com.vitaplatz.field.service.ClubService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/clubs")
@RequiredArgsConstructor
public class ClubController {
    private final ClubService clubService;

    @GetMapping
    public CommonResponse<List<ClubEntity>> getAllClubs() {
        return CommonResponse.success(clubService.getAllClubs());
    }

    @GetMapping("/{id}")
    public CommonResponse<ClubEntity> getClubById(@PathVariable UUID id) {
        return CommonResponse.success(clubService.getClubById(id));
    }
}
