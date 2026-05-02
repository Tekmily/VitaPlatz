package com.vitaplatz.common.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class CommonResponse<T> {
    private T data;
    private String error;

    public static <T> CommonResponse<T> success(T data) {
        return new CommonResponse<>(data, null);
    }

    public static <T> CommonResponse<T> error(String message) {
        return new CommonResponse<>(null, message);
    }
}
