package com.vitaplatz.backend.service;

import com.vitaplatz.backend.domain.User;
import com.vitaplatz.backend.domain.WalletTransaction;
import com.vitaplatz.backend.dto.TransactionRequest;
import com.vitaplatz.backend.repository.UserRepository;
import com.vitaplatz.backend.repository.WalletTransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class WalletService {

    private final UserRepository userRepository;
    private final WalletTransactionRepository transactionRepository;

    public Double getBalance(UUID userId) {
        User user = userRepository.findById(userId).orElseThrow();
        return user.getVtcoinBalance() != null ? user.getVtcoinBalance() : 0.0;
    }

    public List<WalletTransaction> getTransactions(UUID userId) {
        return transactionRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    @Transactional
    public WalletTransaction processTransaction(UUID userId, TransactionRequest request) {
        User user = userRepository.findById(userId).orElseThrow();
        Double currentBalance = user.getVtcoinBalance() != null ? user.getVtcoinBalance() : 0.0;
        
        Double newBalance = currentBalance + request.getAmount();
        if (newBalance < 0) {
            throw new RuntimeException("Yetersiz VtCoin bakiyesi.");
        }
        
        user.setVtcoinBalance(newBalance);
        userRepository.save(user);

        WalletTransaction tx = WalletTransaction.builder()
                .userId(userId)
                .amount(request.getAmount())
                .description(request.getDescription())
                .type(request.getType())
                .build();

        return transactionRepository.save(tx);
    }
}
