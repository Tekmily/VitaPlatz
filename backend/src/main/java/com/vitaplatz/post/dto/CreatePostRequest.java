package com.vitaplatz.post.dto;

import lombok.Data;

@Data
public class CreatePostRequest {
    private String contentType;
    private String textContent;
    private String mediaUrl;
}
