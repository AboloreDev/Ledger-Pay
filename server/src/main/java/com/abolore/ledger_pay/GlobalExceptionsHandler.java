package com.abolore.ledger_pay;

import java.time.Instant;

import org.apache.kafka.common.errors.AuthenticationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.abolore.ledger_pay.common.exceptions.DomainException;
import com.abolore.ledger_pay.common.exceptions.ErrorCode;

@RestControllerAdvice
public class GlobalExceptionsHandler {

    @ExceptionHandler(DomainException.class)
    public ProblemDetail handleDomainException(DomainException ex) {

        ErrorCode code = ex.getErrorCode();

        ProblemDetail problem = ProblemDetail.forStatusAndDetail(
                code.getStatus(),
                ex.getMessage());

        problem.setTitle(code.getTitle());
        problem.setProperty("errorCode", code.name());
        problem.setProperty("timestamp", Instant.now());

        return problem;
    }

    @ExceptionHandler(AuthenticationException.class)
    public ProblemDetail handleAuthenticationException(AuthenticationException ex) {

        ProblemDetail problem = ProblemDetail.forStatusAndDetail(
                HttpStatus.UNAUTHORIZED,
                "Invalid email or password");

        problem.setTitle("Authentication Failed");
        problem.setProperty("errorCode", "INVALID_CREDENTIALS");
        problem.setProperty("timestamp", Instant.now());

        return problem;
    }
}