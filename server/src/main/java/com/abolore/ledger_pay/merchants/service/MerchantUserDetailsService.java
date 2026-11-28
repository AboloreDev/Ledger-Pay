package com.abolore.ledger_pay.merchants.service;

import java.util.Locale;

import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.abolore.ledger_pay.merchants.entity.Merchant;
import com.abolore.ledger_pay.merchants.entity.MerchantStatus;
import com.abolore.ledger_pay.merchants.repository.MerchantRepository;

@Service
public class MerchantUserDetailsService implements UserDetailsService {

    private final MerchantRepository merchantRepository;

    public MerchantUserDetailsService(MerchantRepository merchantRepository) {
        this.merchantRepository = merchantRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email) {
        Merchant merchant = merchantRepository
                .findByEmail(email.trim().toLowerCase(Locale.ROOT))
                .orElseThrow(() -> new UsernameNotFoundException("Email not found"));

        return User.builder()
                .username(merchant.getEmail())
                .password(merchant.getPasswordHash())
                .roles(merchant.getRole().name())
                .disabled(merchant.getStatus() != MerchantStatus.ACTIVE)
                .build();
    }

}
