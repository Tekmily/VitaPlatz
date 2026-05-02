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
    private String content;
    private String mediaUrl;
    private String mediaType;
    private Integer likesCount;
    private Integer commentsCount;
    private LocalDateTime createdAt;
}
