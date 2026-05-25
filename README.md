# TestMu AI - SDET 2 Assessment

## Overview

This repository contains a scalable end-to-end automation framework built using Playwright with TypeScript for the TestMu AI SDET-2 Quality Engineering Challenge.

The framework is designed to support:

- UI Testing
- API Testing
- Integration Testing
- Cross-browser execution
- CI/CD execution
- Reporting and failure artifacts
- Data-driven testing
- Reusable utilities and abstraction layers

The primary goal of this framework is maintainability, scalability, reliability, and ease of onboarding for new engineers.

---

# Tech Stack

| Layer | Technology |
|---|---|
| UI Automation | Playwright |
| Language | TypeScript |
| API Testing | Playwright APIRequestContext |
| Reporting | Playwright HTML + Allure |
| CI/CD | GitHub Actions |
| Test Design | Page Object Model |
| Data Management | JSON Fixtures |
| Environment Config | dotenv |

---

# Framework Architecture

The framework follows a layered architecture with clear separation of concerns.

```text
testmu-sdet2-sweta/
│
├── src/
│   └── pages/
│       ├── BasePage.ts
│       ├── LoginPage.ts
│       └── DashboardPage.ts
│
├── api/
│   ├── AuthAPI.ts
│   └── UsersAPI.ts
│
├── utils/
│   ├── Logger.ts
│   ├── WaitHelper.ts
│   ├── RetryHelper.ts
│   └── AssertionHelper.ts
│
│
├── tests/
│   ├── ui/
│   │   ├── login.spec.ts
│   │   ├── dashboard.spec.ts
│   │   └── validation.spec.ts
│   │
│   ├── api/
│   │   ├── auth.spec.ts
│   │   ├── users.spec.ts
│   │   └── negative.spec.ts
│   │
│   └── integration/
│       └── user-flow.spec.ts
│
├── fixtures/
│   ├── users.json
│   └── invalidUsers.json
│
├── reports/
│   ├── allure-report/
│   └── playwright-report/
│
├── allure-results/
├── test-results/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── playwright.config.ts
├── playwright.api.config.ts
├── package.json
├── tsconfig.json
├── .env
├── README.md
├── test-strategy.md
└── ai-usage-log.md
```

---

# Design Decisions

## 1. Page Object Model (POM)

POM was selected to:
- Improve maintainability
- Avoid duplicate selectors
- Encapsulate page behavior
- Improve readability

Selectors are isolated inside page classes and not exposed directly to test files.

---

## 2. Data-Driven Testing

Test data is externalized into JSON fixtures.

Benefits:
- Easy scaling of test coverage
- Cleaner test files
- Easier maintenance
- Supports parameterized execution

Example:
- users.json
- invalidUsers.json

---

## 3. Cross-Browser Strategy

Tests execute on:
- Chromium
- Firefox

This validates browser compatibility and improves regression confidence.

---

## 4. Retry Strategy

Retries are enabled to reduce transient failures caused by:
- Network instability
- Browser timing issues
- Environment fluctuations

```ts
retries: process.env.CI ? 2 : 1
```

---

## 5. Reporting Strategy

The framework integrates:
- Playwright HTML Report
- Allure Reports
- Screenshots on failure
- Video recording on failure
- Trace collection on failure

This improves debugging and test trustworthiness.

---

# Features Implemented

## UI Testing

Covered scenarios:
- Login flow
- Dashboard validation
- Form validation
- Multi-browser smoke execution

Application under test:
- OrangeHRM Demo Application

---

## API Testing

Covered scenarios:
- POST request validation
- Negative API scenarios
- Response validation
- Status code assertions
- Response body assertions

Application under test:
- JSONPlaceholder APIs

---

## Integration Testing

Implemented combined UI + API validation flow:
- API data retrieval
- UI login validation
- End-to-end workflow validation

---

# Utilities

Reusable utilities include:
- Base page methods
- Custom waits
- Assertions
- Environment configuration
- Logging utilities

---

# Environment Configuration

Environment variables are managed using `.env`.

Example:

```env
BASE_URL=https://opensource-demo.orangehrmlive.com/web/index.php
API_BASE_URL=https://jsonplaceholder.typicode.com
```

---

# Installation

## Clone Repository

```bash
git clone <repo-url>
```

## Install Dependencies

```bash
npm install
```

## Install Playwright Browsers

```bash
npx playwright install
```

---

# Running Tests

## Run All Tests

```bash
npx playwright test
```

---

## Run UI Tests

```bash
npx playwright test tests/ui
```

---

## Run API Tests

```bash
npx playwright test tests/api --config=playwright.api.config.ts
```

---

## Run Integration Tests

```bash
npx playwright test tests/integration
```

---

## Run Specific Test

```bash
npx playwright test tests/ui/login.spec.ts
```

---

# Reporting

## Open Playwright Report

```bash
npx playwright show-report
```

---

## Generate Allure Report

```bash
allure generate ./allure-results --clean -o ./reports/allure-report
```

## Open Allure Report

```bash
allure open ./reports/allure-report
```

---

# CI/CD Integration

GitHub Actions pipeline is configured to:
- Run tests on push
- Run tests on pull request
- Publish Playwright reports
- Store artifacts
- Support retries
- Enable automated regression execution

Workflow location:

```text
.github/workflows/playwright.yml
```

---

# Failure Artifacts

The framework automatically captures:
- Screenshots
- Videos
- Playwright traces

Artifacts are attached to reports for debugging.

---

# Scalability Considerations

The framework is designed to scale by:
- Supporting modular test additions
- Encapsulating reusable logic
- Separating test data
- Supporting environment switching
- Supporting parallel execution

---

# Future Improvements

With additional time, the following enhancements would be added:

- Docker-based execution
- Accessibility testing
- Visual regression testing
- Contract testing
- Database validation
- Slack notifications
- Test analytics dashboard
- Performance monitoring
- Dynamic test data generation
- Parallel sharding in CI

---

# Why Playwright?

Playwright was selected because of:
- Built-in parallel execution
- Excellent browser support
- Strong API testing support
- Built-in tracing and reporting
- Reliable auto-waiting
- Modern TypeScript ecosystem

---

# Author

Sweta Mishra