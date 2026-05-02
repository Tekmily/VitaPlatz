package com.vitaplatz.field.controller;

import com.vitaplatz.common.dto.CommonResponse;
import com.vitaplatz.field.entity.CourtEntity;
import com.vitaplatz.field.service.CourtService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/courts")
@RequiredArgsConstructor
public class ClubCourtController {
    private final CourtService courtService;

    @GetMapping
    public CommonResponse<List<CourtEntity>> getAllCourts() {
        return CommonResponse.success(courtService.getAllCourts());
    }

    @GetMapping("/{id}")
    public CommonResponse<CourtEntity> getCourtById(@PathVariable UUID id) {
        return CommonResponse.success(courtService.getCourtById(id));
    }

    @GetMapping("/type/{type}")
    public CommonResponse<List<CourtEntity>> getCourtsByType(@PathVariable String type) {
        return CommonResponse.success(courtService.getCourtsByType(type));
    }
}
