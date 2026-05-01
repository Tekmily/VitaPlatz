package com.vitaplatz.post.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class PostResponse {
    private UUID id;
    private UUID authorId;
    private String authorName;
    private String contentType;
    private String textContent;
    private String mediaUrl;
    private LocalDateTime createdAt;
}
