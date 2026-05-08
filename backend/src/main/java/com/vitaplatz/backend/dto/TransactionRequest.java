package com.vitaplatz.backend.dto;

import lombok.Data;

@Data
public class TransactionRequest {
    private Double amount;
    private String description;
    private String type; // e.g. "DEPOSIT", "DEDUCT", "EARN"
}
