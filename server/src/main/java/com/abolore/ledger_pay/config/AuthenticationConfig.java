package com.abolore.ledger_pay.config;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.abolore.ledger_pay.auth.service.AdminUserDetailsService;
import com.abolore.ledger_pay.merchant_keys.security.MerchantApiKeyAuthenticationProvider;
import com.abolore.ledger_pay.merchants.service.MerchantUserDetailsService;

@Configuration
public class AuthenticationConfig {

    // Admin Auth Manager config
    @Bean("adminAuthenticationProvider")
    public AuthenticationProvider adminAuthenticationProvider(AdminUserDetailsService userDetailsService,
            PasswordEncoder passwordEncoder) {

        DaoAuthenticationProvider provider = new DaoAuthenticationProvider(userDetailsService);

        provider.setPasswordEncoder(passwordEncoder);

        return provider;
    }

    @Bean("adminAuthenticationManager")
    @Primary
    public AuthenticationManager adminAuthenticationManager(
            @Qualifier("adminAuthenticationProvider") AuthenticationProvider provider) {

        return new ProviderManager(provider);
    }

    // Merchant Auth Manager config
    @Bean("merchantAuthenticationProvider")
    public AuthenticationProvider merchantAuthenticationProvider(MerchantUserDetailsService merchantUserDetailsService,
            PasswordEncoder passwordEncoder) {

        DaoAuthenticationProvider provider = new DaoAuthenticationProvider(merchantUserDetailsService);

        provider.setPasswordEncoder(passwordEncoder);

        return provider;
    }

    @Bean("merchantAuthenticationManager")
    public AuthenticationManager merchantAuthenticationManager(
            @Qualifier("merchantAuthenticationProvider") AuthenticationProvider merchantAuthenticationProvider) {

        return new ProviderManager(merchantAuthenticationProvider);
    }

    // Merchant ApiKey Auth Manager config
    @Bean("merchantApiKeyAuthenticationManager")
    public AuthenticationManager merchantApiKeyAuthenticationManager(MerchantApiKeyAuthenticationProvider provider) {

        return new ProviderManager(provider);
    }

}
