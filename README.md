# Ledger-Pay

**A Payment Processing Backend with Double-Entry Ledger and Transaction Reconciliation**

Ledger-Pay is a payment-processing backend built with Java and Spring Boot. It integrates with Paystack to initiate and verify payments, processes payment events asynchronously, maintains double-entry accounting records, and reconciles internal payment records against provider transactions.

---

## 1. Situation

Payment systems must handle more than successfully collecting money. They must also ensure that payment events are not lost, duplicate transactions are not processed, and financial records remain consistent.

In distributed payment systems, several challenges can arise:

- Network failures can interrupt communication between services.
- Webhook events can be delivered more than once.
- Payment confirmations may be delayed.
- Asynchronous processing can introduce consistency challenges.
- Internal payment records may differ from payment provider records.
- Financial transactions require accurate and traceable accounting records.

These challenges informed the design of Ledger-Pay.

## 2. Objective

The objective was to build a backend payment-processing system that demonstrates how financial transactions can be processed reliably, recorded accurately, and reconciled against an external payment provider.

The project focuses on:

- Integrating with Paystack for payment initiation and transaction verification.
- Implementing idempotent payment and webhook processing.
- Applying the Transactional Outbox Pattern for reliable event publishing.
- Using Kafka for asynchronous event processing.
- Maintaining financial records through a double-entry ledger.
- Implementing merchant authentication and resource isolation.
- Reconciling internal transactions against Paystack transaction records.
- Persisting reconciliation results and reporting discrepancies.

## 3. Results

Ledger-Pay implements the following capabilities:

### Payment processing
- Merchant registration and authentication.
- Merchant-scoped payment creation.
- Paystack payment initiation.
- Payment status updates following provider verification.
- Payment reference uniqueness and duplicate request protection.

### Reliable event processing
- Webhook signature validation.
- Webhook event auditing.
- Webhook deduplication.
- Transactional Outbox Pattern for persisting events before asynchronous publishing.
- Background workers for processing pending outbox records.
- Kafka-based event publishing and consumption.
- Retry handling for failed event publishing.

### Double-entry ledger
- Journal entries for successful payments.
- Debit and credit accounting records.
- Provider Clearing and Merchant Payable accounts.
- Balanced journal entry validation.
- Duplicate journal posting protection.
- Persistent financial transaction records.

### Transaction reconciliation
- Comparison of internal payment records against Paystack transactions.
- Matching based on transaction references, amounts, currencies, and statuses.
- Identification of discrepancies.
- Persistent reconciliation runs and results.
- Merchant-scoped reconciliation and administrative access.

Reconciliation is designed to identify discrepancies rather than silently modify financial records.

## 4. Technology

| Technology | Purpose |
|---|---|
| Java | Backend programming language |
| Spring Boot | Application framework |
| Spring Security | Authentication and authorization |
| Spring Data JPA / Hibernate | Database persistence |
| PostgreSQL | Relational database |
| Flyway | Database schema migrations |
| Apache Kafka | Asynchronous event processing |
| Docker | Containerisation |
| Paystack API | Payment initiation and verification |
| JUnit / Mockito | Testing |

---

## Architecture Overview

The system uses asynchronous processing to separate payment initiation, webhook ingestion, and payment processing.

```text
                 MERCHANT
                    |
                    v
              Spring Boot API
                    |
                    v
             Payment Service
                    |
          +---------+---------+
          |                   |
          v                   v
      PostgreSQL          Outbox Event
          |                   |
          |                   v
          |              Outbox Worker
          |                   |
          |                   v
          |                Kafka
          |                   |
          |                   v
          |             Kafka Consumer
          |                   |
          |                   v
          |            Paystack Verification
          |                   |
          +-------------------+
                    |
                    v
             Payment Processing
                    |
                    v
              Ledger Posting
                    |
                    v
             Journal Entries
```

**Webhook processing** follows a similar asynchronous approach:

1. Paystack sends a webhook to the application.
2. The application validates the webhook signature.
3. The event is audited and persisted in the webhook outbox.
4. A background worker publishes the event to Kafka.
5. A Kafka consumer processes the event and verifies the transaction with Paystack.
6. The payment is updated and the corresponding journal entries are posted.

## Key Engineering Concepts

The project demonstrates practical implementation of:

- **Transactional Outbox Pattern:** Persists business events alongside database changes to reduce the risk of losing events during failures.
- **Idempotency:** Prevents duplicate event processing and duplicate financial postings.
- **Double-entry bookkeeping:** Ensures successful payment transactions produce corresponding debit and credit entries.
- **Asynchronous processing:** Uses Kafka to decouple event publishing from consumption.
- **Database transactions:** Maintains consistency across related database operations.
- **Reconciliation:** Identifies differences between internal records and external payment provider records.
- **Merchant-level authorization:** Restricts merchants to their own resources.

## Running the Project

### Prerequisites

- Java (version configured by the project)
- Maven
- Docker and Docker Compose
- PostgreSQL
- Apache Kafka
- Paystack test API credentials

### Configuration

Configure the required application properties and environment variables, including:

- PostgreSQL connection details.
- JWT signing secret.
- Paystack API credentials.
- Kafka bootstrap server configuration.

Do not commit actual API keys, database passwords, or signing secrets to version control.

### Start the application

1. Clone the repository.
2. Configure the required environment variables.
3. Start the infrastructure services.
4. Run the Spring Boot application using Maven.

```bash
git clone <repository-url>
cd ledger-pay
./mvnw spring-boot:run
```

## Project Scope

Ledger-Pay focuses on payment processing, transaction verification, double-entry ledger posting, and transaction reconciliation.

It is a portfolio and learning project, not a production-certified payment platform. Settlement reconciliation, merchant payouts, and production operational controls are outside its current scope.

## Author

**Abolore**

