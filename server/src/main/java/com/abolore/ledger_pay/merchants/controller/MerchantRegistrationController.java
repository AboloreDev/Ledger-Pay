package com.abolore.ledger_pay.merchants.controller;

import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.abolore.ledger_pay.auth.dto.LoginResponse;
import com.abolore.ledger_pay.merchants.dto.MerchantLoginRequest;
import com.abolore.ledger_pay.merchants.dto.MerchantPrincipal;
import com.abolore.ledger_pay.merchants.dto.MerchantProfileResponse;
import com.abolore.ledger_pay.merchants.dto.MerchantRegistrationApiKeyRequest;
import com.abolore.ledger_pay.merchants.dto.MerchantRegistrationApiKeyResponse;
import com.abolore.ledger_pay.merchants.dto.MerchantRegistrationRequest;
import com.abolore.ledger_pay.merchants.dto.MerchantRegistrationResponse;
import com.abolore.ledger_pay.merchants.mapper.MerchantProfileMapper;
import com.abolore.ledger_pay.merchants.service.MerchantLoginService;
import com.abolore.ledger_pay.merchants.service.MerchantRegistrationService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/merchants")
public class MerchantRegistrationController {

    private final MerchantRegistrationService registrationService;
    private final MerchantLoginService merchantLoginService;
    private final MerchantProfileMapper merchantProfileMapper;

    public MerchantRegistrationController(
            MerchantRegistrationService registrationService, MerchantProfileMapper merchantProfileMapper,
            MerchantLoginService merchantLoginService) {
        this.registrationService = registrationService;
        this.merchantProfileMapper = merchantProfileMapper;
        this.merchantLoginService = merchantLoginService;
    }

    @PostMapping("/register-api-key")
    public ResponseEntity<MerchantRegistrationApiKeyResponse> register(
            @Valid @RequestBody MerchantRegistrationApiKeyRequest request) {

        MerchantRegistrationApiKeyResponse response = registrationService.register(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);
    }

    @PostMapping("/register-merchant")
    public ResponseEntity<MerchantRegistrationResponse> register(
            @Valid @RequestBody MerchantRegistrationRequest request) {

        MerchantRegistrationResponse response = registrationService.registerWithPassword(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);
    }

    @PostMapping("/login-merchant")
    public ResponseEntity<LoginResponse> login(
            @Valid @RequestBody MerchantLoginRequest request) {

        LoginResponse response = merchantLoginService.login(request);

        return ResponseEntity.status(HttpStatus.OK)
                .body(response);
    }

    @PostMapping("/generate-key")
    public ResponseEntity<String> generateNewApiKey(@RequestBody UUID merchantId) {

        String response = registrationService.generateNewApiKey(merchantId);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/me")
    public ResponseEntity<MerchantProfileResponse> getProfile(Authentication authentication) {

        MerchantPrincipal merchant = (MerchantPrincipal) authentication.getPrincipal();

        MerchantProfileResponse response = merchantProfileMapper.mapResponse(merchant);

        return ResponseEntity.ok(response);
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout() {
        return ResponseEntity.noContent().build();
    }
}