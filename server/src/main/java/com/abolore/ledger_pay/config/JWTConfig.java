package com.abolore.ledger_pay.config;

import java.util.Base64;

import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtValidators;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;

import com.nimbusds.jose.JWSAlgorithm;
import com.nimbusds.jose.jwk.JWKSet;
import com.nimbusds.jose.jwk.KeyUse;
import com.nimbusds.jose.jwk.OctetSequenceKey;
import com.nimbusds.jose.jwk.source.ImmutableJWKSet;
import com.nimbusds.jose.jwk.source.JWKSource;
import com.nimbusds.jose.proc.SecurityContext;

@Configuration
public class JWTConfig {

        @Bean
        public JwtEncoder jwtEncoder(
                        @Value("${app.jwt.secret}") String secret) {

                SecretKey secretKey = createSecretKey(secret);

                OctetSequenceKey jwk = new OctetSequenceKey.Builder(secretKey)
                                .keyUse(KeyUse.SIGNATURE)
                                .algorithm(JWSAlgorithm.HS256)
                                .build();

                JWKSource<SecurityContext> jwkSource = new ImmutableJWKSet<>(new JWKSet(jwk));

                return new NimbusJwtEncoder(jwkSource);
        }

        @Bean
        public JwtDecoder jwtDecoder(
                        @Value("${app.jwt.secret}") String secret,
                        @Value("${app.jwt.issuer}") String issuer) {

                SecretKey secretKey = createSecretKey(secret);

                NimbusJwtDecoder decoder = NimbusJwtDecoder
                                .withSecretKey(secretKey)
                                .macAlgorithm(MacAlgorithm.HS256)
                                .build();

                decoder.setJwtValidator(
                                JwtValidators.createDefaultWithIssuer(issuer));

                return decoder;
        }

        private SecretKey createSecretKey(String secret) {
                byte[] decodedSecret = Base64.getDecoder().decode(secret);

                if (decodedSecret.length < 32) {
                        throw new IllegalArgumentException(
                                        "JWT secret must contain at least 32 decoded bytes for HS256");
                }

                return new SecretKeySpec(decodedSecret, "HmacSHA256");
        }
}