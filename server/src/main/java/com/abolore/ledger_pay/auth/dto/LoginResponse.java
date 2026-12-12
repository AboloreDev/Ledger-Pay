package com.abolore.ledger_pay.auth.dto;

public record LoginResponse(
        String accessToken,
        String tokenType,
        long expiresIn,
        UserDto user) {
    public static LoginResponse bearer(String accessToken, long expiresIn, UserDto user) {
        return new LoginResponse(accessToken, "Bearer", expiresIn, user);
    }

    public record UserDto(
            String id,
            String name,
            String email,
            String status) {
    }
}
