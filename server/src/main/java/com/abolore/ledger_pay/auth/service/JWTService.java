package com.abolore.ledger_pay.auth.service;

import java.time.Clock;
import java.time.Instant;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;

import com.abolore.ledger_pay.auth.dto.LoginResponse;
import com.abolore.ledger_pay.merchants.entity.Merchant;
import com.abolore.ledger_pay.merchants.repository.MerchantRepository;

@Service
public class JWTService {

        private final JwtEncoder jwtEncoder;
        private final Clock clock;
        private final String issuer;
        private final long expirationSeconds;
        private final MerchantRepository merchantRepository;

        public JWTService(
                        JwtEncoder jwtEncoder,
                        Clock clock,
                        @Value("${app.jwt.issuer}") String issuer,
                        @Value("${app.jwt.expiration-seconds}") long expirationSeconds,
                        MerchantRepository merchantRepository) {

                this.jwtEncoder = jwtEncoder;
                this.clock = clock;
                this.issuer = issuer;
                this.expirationSeconds = expirationSeconds;
                this.merchantRepository = merchantRepository;
        }

        public LoginResponse generateToken(Authentication authentication) {

                Instant issuedAt = clock.instant();
                Instant expiresAt = issuedAt.plusSeconds(expirationSeconds);

                List<String> roles = authentication.getAuthorities()
                                .stream()
                                .map(GrantedAuthority::getAuthority)
                                .map(role -> role.replaceFirst("^ROLE_", ""))
                                .toList();

                JwtClaimsSet claims = JwtClaimsSet.builder()
                                .issuer(issuer)
                                .subject(authentication.getName())
                                .issuedAt(issuedAt)
                                .expiresAt(expiresAt)
                                .claim("roles", roles)
                                .build();

                JwsHeader header = JwsHeader.with(MacAlgorithm.HS256)
                                .build();

                String token = jwtEncoder.encode(
                                JwtEncoderParameters.from(header, claims))
                                .getTokenValue();

                Merchant merchant = merchantRepository.findByEmail(authentication.getName())
                                .orElseThrow(() -> new UsernameNotFoundException("Merchant not found"));

                LoginResponse.UserDto userDto = new LoginResponse.UserDto(
                                merchant.getId(),
                                merchant.getName(),
                                merchant.getEmail(),
                                merchant.getStatus().name(),
                                merchant.getRole());

                return LoginResponse.bearer(token, expirationSeconds, userDto);
        }
}