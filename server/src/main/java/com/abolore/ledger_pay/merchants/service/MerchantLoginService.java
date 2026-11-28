package com.abolore.ledger_pay.merchants.service;

import java.util.Locale;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import com.abolore.ledger_pay.auth.dto.LoginResponse;
import com.abolore.ledger_pay.auth.service.JWTService;
import com.abolore.ledger_pay.merchants.dto.MerchantLoginRequest;

@Service
public class MerchantLoginService {
    private final AuthenticationManager merchantAuthenticationManager;
    private final JWTService jwtService;

    public MerchantLoginService(
            @Qualifier("merchantAuthenticationManager") AuthenticationManager merchantAuthenticationManager,
            JWTService jwtService) {
        this.merchantAuthenticationManager = merchantAuthenticationManager;
        this.jwtService = jwtService;
    }

    public LoginResponse login(MerchantLoginRequest merchantLoginRequest) {
        Authentication authentication = merchantAuthenticationManager.authenticate(
                UsernamePasswordAuthenticationToken.unauthenticated(
                        merchantLoginRequest.email().trim().toLowerCase(Locale.ROOT),
                        merchantLoginRequest.password()));

        return jwtService.generateToken(authentication);

    }
}
