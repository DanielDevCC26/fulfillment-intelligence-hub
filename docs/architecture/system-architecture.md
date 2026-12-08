# System Architecture

## Fulfillment Intelligence Hub

**Version:** 1.0.0
**Status:** Proposed
**Architecture:** Modular Monolith with Supporting Services
**Repository Strategy:** Monorepo
**Deployment Strategy:** Local-first

---

## 1. Architecture Overview

Fulfillment Intelligence Hub adopts a modular,
local-first architecture designed to integrate
operational logistics management, data engineering,
machine learning, generative AI, and workflow automation.

The system prioritizes maintainability, reliability,
security, reproducibility, and zero financial cost.

The operational backend follows a modular monolith
approach, supported by dedicated data processing,
AI tooling, and automation services.

## 2. Architecture Principles

- Separation of concerns.
- Modular business domains.
- Explicit service boundaries.
- Type-safe communication.
- Transactional consistency.
- Tenant-level data isolation.
- Secure-by-default implementation.
- Local-first infrastructure.
- Provider-independent AI integration.
- Automated testing.
- Observable application behavior.
- Reproducible development environments.

## 3. System Components

### 3.1 Frontend Application

Technologies:

- Next.js
- React
- TypeScript

Responsibilities:

- Authentication interface.
- Operational management dashboards.
- Inventory and warehouse management.
- Order lifecycle visualization.
- Quality control interfaces.
- Shipping management.
- Client portal.
- AI assistant interface.
- Administrative settings.

The frontend communicates with the backend through
authenticated REST APIs.

Direct database access from the frontend is prohibited.

### 3.2 Backend Application

Technologies:

- Node.js
- TypeScript
- Fastify
- Prisma
- Zod

Responsibilities:

- REST API endpoints.
- Authentication and authorization.
- Business rule enforcement.
- Inventory allocation.
- Order lifecycle management.
- Tenant context management.
- Integration event processing.
- Transactional outbox.
- Audit logging.
- Structured input validation.

The backend is organized into independent business
modules within a single deployable application.

### 3.3 Database

Technology:

- PostgreSQL

Responsibilities:

- Operational data persistence.
- Transactional consistency.
- Relational integrity.
- Tenant-level isolation.
- Row-level security.
- Audit trails.
- Analytical data storage.
- Integration event persistence.

Database schemas:

- operational
- raw
- trusted
- refined

Operational transactions are separated from analytical
processing responsibilities.

Prisma manages application-level database access.

Native PostgreSQL migrations implement database
features that require direct SQL configuration.

### 3.4 Data Engineering

Technologies:

- Python
- Pandas
- SQL

Responsibilities:

- Synthetic data generation.
- Data ingestion.
- Data validation.
- Data cleaning.
- Deduplication.
- Data transformation.
- Analytical aggregation.
- Data quality monitoring.

Data processing follows the Raw, Trusted, and
Refined architecture.

### 3.5 Machine Learning

Technologies:

- Python
- Pandas
- Scikit-learn

Responsibilities:

- Shipment delay prediction.
- Demand forecasting.
- Inventory shortage prediction.
- Feature engineering.
- Model training.
- Model evaluation.
- Model versioning.
- Prediction persistence.

Models must be evaluated using appropriate validation
strategies and documented performance metrics.

Synthetic data limitations must be explicitly recorded.

### 3.6 Generative AI

Technologies:

- Ollama
- AI SDK
- Zod
- Model Context Protocol

Responsibilities:

- Natural-language operational assistance.
- Controlled tool execution.
- Evidence-based recommendations.
- Structured response generation.
- Operational risk identification.
- Human approval requests.
- AI response evaluation.
- Model usage monitoring.

The AI assistant must not receive unrestricted
database access.

Operational information is retrieved through approved,
tenant-aware tools.

Sensitive actions require explicit human approval.

AI provider interfaces must remain independent from
specific model implementations.

### 3.7 Workflow Automation

Technology:

- n8n Community Edition

Responsibilities:

- Batch expiration alerts.
- Inventory shortage alerts.
- Shipment delay notifications.
- Operational report generation.
- Human approval workflows.
- Integration event handling.
- Workflow execution monitoring.
- Retry and failure handling.

All workflows execute locally.

External paid integrations are prohibited.

Notifications are delivered through local application
interfaces or simulated external channels.

### 3.8 Infrastructure

Technologies:

- Docker
- Docker Compose
- Terraform
- GitHub Actions

Responsibilities:

- Local service orchestration.
- Reproducible environments.
- Infrastructure configuration.
- Automated validation.
- Continuous integration.
- Cloud architecture documentation.

Terraform definitions may describe future Google
Cloud infrastructure.

No paid cloud resources will be provisioned.

Cloud infrastructure definitions are not considered
production-validated without an actual deployment.

## 4. Communication Architecture

### Frontend to Backend

Protocol: HTTP/REST

Format: JSON

Authentication: authenticated application sessions
or validated access tokens.

### Backend to PostgreSQL

Protocol: PostgreSQL connection.

Access: Prisma and controlled native SQL.

Security: database roles, tenant context, RLS,
and transaction boundaries.

### Data Engineering to PostgreSQL

Protocol: PostgreSQL connection.

Access: dedicated database roles with limited
permissions.

Responsibilities: ingestion, transformation,
aggregation, and analytical processing.

### AI Assistant to Operational Tools

Protocol: MCP and internal service interfaces.

Access: approved tenant-aware tools.

Default behavior: read-only.

Sensitive operations: explicit human approval.

### Backend to Automation

Protocol: HTTP webhooks and transactional
outbox events.

Reliability: retries, idempotency, and execution logs.

### External Integrations

Protocol: simulated REST APIs and webhooks.

Integration categories:

- Marketplaces.
- E-commerce platforms.
- ERP systems.
- Shipping carriers.

No proprietary credentials or real external
transactions are required.

## 5. Operational Event Flow

1. A simulated marketplace submits an order.
2. The backend validates the incoming event.
3. Idempotency rules prevent duplicate processing.
4. Inventory availability is verified.
5. Eligible batches are allocated using FEFO.
6. The order enters the picking workflow.
7. Packaging rules and kit requirements are applied.
8. Quality inspection validates the order.
9. Shipping options are evaluated.
10. The order is dispatched.
11. Tracking events update shipment status.
12. Analytical pipelines process operational data.
13. Machine learning identifies operational risks.
14. Automation workflows generate alerts.
15. The AI assistant provides evidence-based insights.

## 6. Security Architecture

Security controls include:

- Authentication.
- Role-based access control.
- PostgreSQL row-level security.
- Tenant-aware database operations.
- Least-privilege database roles.
- Input validation.
- Password hashing.
- Secret management.
- Audit logging.
- Controlled AI tool access.
- Human approval for sensitive actions.

Application database roles must not bypass RLS.

Tenant context must be established and validated
within appropriate transaction boundaries.

## 7. Repository Structure

fulfillment-intelligence-hub/
  apps/
    web/
    api/
  services/
    data-engineering/
    machine-learning/
    ai/
    mcp/
  packages/
    shared/
    database/
  automation/
    n8n/
  infrastructure/
    docker/
    terraform/
  data/
    synthetic/
  tests/
    integration/
    e2e/
  docs/
    specifications/
    architecture/
    adr/
  scripts/
  .github/
    workflows/
  README.md
  .gitignore
  .env.example
  compose.yaml

This structure represents the planned repository
organization.

Directories will be introduced incrementally as
their corresponding components are implemented.

## 8. Testing Strategy

### Unit Testing

Tools:

- Vitest
- Pytest

Scope:

- Business rules.
- Validation schemas.
- Data transformations.
- Inventory calculations.
- Model utilities.

### Integration Testing

Scope:

- REST API behavior.
- Database transactions.
- Tenant isolation.
- Row-level security.
- Event processing.
- Workflow execution.
- AI tool execution.

### End-to-End Testing

Tool:

- Playwright

Scope:

- Authentication.
- Order creation.
- Inventory management.
- Quality inspection.
- Shipment processing.
- Dashboard interaction.
- AI assistant interaction.

## 9. Observability

The platform must provide:

- Structured application logs.
- Request identifiers.
- Integration event identifiers.
- Data pipeline execution records.
- Workflow execution history.
- AI interaction logs.
- Model latency metrics.
- Operational audit trails.

Sensitive information must not be exposed in logs.

## 10. Cost Management

Project budget: BRL 0.00.

The architecture must operate without:

- Paid AI APIs.
- Paid cloud infrastructure.
- Paid automation subscriptions.
- Paid database services.
- Paid monitoring services.

All essential services must support local execution.

GitHub-hosted automation must remain within
available free usage allowances.

## 11. Architecture Decisions

Significant architectural decisions are documented
using Architecture Decision Records (ADRs).

Each ADR includes:

- Context.
- Decision.
- Alternatives.
- Consequences.
- Status.

## 12. Architecture Limitations

- Synthetic data does not represent actual
  commercial operational performance.
- Local AI performance depends on available hardware.
- External integrations are simulated.
- Cloud infrastructure is not deployed.
- Regulatory workflows do not constitute official
  compliance certification.

These limitations must remain visible in the
project documentation.
