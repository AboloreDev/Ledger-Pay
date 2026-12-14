package com.abolore.ledger_pay.auth.dto;

import java.util.UUID;

import com.abolore.ledger_pay.merchants.entity.MerchantRole;

public record LoginResponse(
        String accessToken,
        String tokenType,
        long expiresIn,
        UserDto user) {
    public static LoginResponse bearer(String accessToken, long expiresIn, UserDto user) {
        return new LoginResponse(accessToken, "Bearer", expiresIn, user);
    }

    public record UserDto(
            UUID id,
            String name,
            String email,
            String status,
            MerchantRole role) {
    }
}
