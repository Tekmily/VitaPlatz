package com.vitaplatz.backend.controller;

import com.vitaplatz.backend.domain.User;
import com.vitaplatz.backend.domain.WalletTransaction;
import com.vitaplatz.backend.dto.TransactionRequest;
import com.vitaplatz.backend.service.WalletService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/wallet")
@RequiredArgsConstructor
public class WalletController {

    private final WalletService walletService;

    @GetMapping("/balance")
    public ResponseEntity<?> getBalance(@AuthenticationPrincipal User user) {
        Double balance = walletService.getBalance(user.getId());
        return ResponseEntity.ok(Map.of("balance", balance));
    }

    @GetMapping("/transactions")
    public ResponseEntity<List<WalletTransaction>> getTransactions(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(walletService.getTransactions(user.getId()));
    }

    @PostMapping("/transaction")
    public ResponseEntity<?> processTransaction(
            @AuthenticationPrincipal User user,
            @RequestBody TransactionRequest request) {
        try {
            WalletTransaction tx = walletService.processTransaction(user.getId(), request);
            Double newBalance = walletService.getBalance(user.getId());
            return ResponseEntity.ok(Map.of(
                    "transaction", tx,
                    "newBalance", newBalance
            ));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
