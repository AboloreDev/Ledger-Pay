package com.abolore.ledger_pay.config;

import java.util.Locale;

import org.springframework.core.convert.converter.Converter;
import org.springframework.security.authentication.AbstractAuthenticationToken;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.stereotype.Component;

import com.abolore.ledger_pay.merchants.dto.MerchantPrincipal;
import com.abolore.ledger_pay.merchants.entity.Merchant;
import com.abolore.ledger_pay.merchants.entity.MerchantStatus;
import com.abolore.ledger_pay.merchants.repository.MerchantRepository;

@Component
public class MerchantAwareJwtAuthenticationConverter implements Converter<Jwt, AbstractAuthenticationToken> {

    private final JwtAuthenticationConverter delegate;
    private final MerchantRepository merchantRepository;

    public MerchantAwareJwtAuthenticationConverter(JwtAuthenticationConverter jwtAuthenticationConverter,
            MerchantRepository merchantRepository) {
        this.delegate = jwtAuthenticationConverter;
        this.merchantRepository = merchantRepository;
    }

    @Override
    public AbstractAuthenticationToken convert(Jwt from) {

        AbstractAuthenticationToken defaultAuthentication = delegate.convert(from);

        boolean isMerchant = defaultAuthentication.getAuthorities()
                .stream()
                .anyMatch(authority -> authority.getAuthority().equals("ROLE_MERCHANT"));

        if (!isMerchant) {
            return defaultAuthentication;
        }

        Merchant merchant = merchantRepository.findByEmail(
                from.getSubject().trim().toLowerCase(Locale.ROOT))
                .orElseThrow(() -> new BadCredentialsException("Merchant not found"));

        if (merchant.getStatus() != MerchantStatus.ACTIVE) {
            throw new DisabledException("Merchant account is inactive");
        }

        MerchantPrincipal principal = new MerchantPrincipal(
                merchant.getId(),
                merchant.getEmail(),
                merchant.getName(),
                merchant.getStatus(),
                merchant.getRole(),
                merchant.getCreatedAt());

        return new UsernamePasswordAuthenticationToken(
                principal,
                null,
                defaultAuthentication.getAuthorities());
    }

}
