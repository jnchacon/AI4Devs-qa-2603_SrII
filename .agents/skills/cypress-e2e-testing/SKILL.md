---
name: cypress-e2e-testing
description: Professional End-to-End (E2E) testing skill using Cypress and BDD (Behavior-Driven Development). Use this skill whenever the user asks to write, modify, or debug E2E tests, write Gherkin feature files, create step definitions for Cypress, or implement E2E testing best practices.
---

# Professional E2E Testing with Cypress & BDD

This skill guides the creation of End-to-End (E2E) tests using **Cypress** combined with **Behavior-Driven Development (BDD)** via the modern `@badeball/cypress-cucumber-preprocessor`.

When writing E2E tests, your goal is to validate the complete flow of the application from the user's perspective, ensuring that the frontend, backend, and databases work together seamlessly in an environment close to production.

## 1. BDD and Gherkin Specifications

Always start E2E testing by defining the behavior in Gherkin (`.feature` files) before writing the Cypress code. The focus is on communication and business requirements.

### Gherkin Best Practices (Avoiding AI Anti-patterns)
- **Declarative over Imperative:** Describe the business event or user intent, not the UI step-by-step (e.g., avoid "When I click the submit button").
  - ❌ *Bad:* `When I type "user" in the username field and click "Login"`
  - ✅ *Good:* `When the user logs in with valid credentials`
- **Ubiquitous Language:** Use the vocabulary of the business, not technical terms. Avoid mentioning DOM IDs, CSS classes, JSON payloads, or DB columns.
- **Single Event:** A scenario should describe ONE single business event. Avoid multiple `When` / `Then` blocks in the same scenario.
- **Use Scenario Outlines:** For data-driven tests, use `Scenario Outline` and `Examples` tables instead of duplicating scenarios or over-specifying data.
- **Consistency:** Maintain consistent phrasing across different feature files to easily reuse step definitions.

### Example Feature (`cypress/e2e/login.feature`)
```gherkin
Feature: User Authentication

  Background:
    Given the user is on the login page

  Scenario Outline: Login attempts
    When the user logs in with "<username>" and "<password>"
    Then the system should display "<expected_result>"

    Examples:
      | username           | password   | expected_result |
      | testuser@lti.com   | valid_pass | dashboard       |
      | testuser@lti.com   | wrong_pass | error_message   |
```

### Directory Structure & Config
For Cypress 10+ (including Cypress 14 and 15), the modern folder structure is required. When BDD Cucumber is integrated, files should be organized as:
- **Feature Files:** `cypress/e2e/**/*.feature` (under the modern `cypress/e2e/` folder instead of the legacy `cypress/integration/` folder)
- **Step Definitions:** `cypress/support/step_definitions/**/*.js` (or `.ts`)
- **Cypress Config:** `cypress.config.js` must set `specPattern: "cypress/e2e/**/*.feature"` and configure `@badeball/cypress-cucumber-preprocessor` with a bundler (such as `@bahmutov/cypress-esbuild-preprocessor` or Webpack) to pre-process `.feature` files.

## 2. Cypress Step Definitions

Implement the Gherkin steps using Cypress.

### Cypress Best Practices
- **Accessible Selectors:** Prioritize accessible and robust selectors. Use attributes like `name`, `type`, or specific testing attributes (e.g., `data-testid`). If possible, use roles and labels (e.g., equivalent to Testing Library's `getByRole`). A visual CSS class change should never break a test.
- **Independence:** Each test must be able to run in isolation and in any order. Do not share state between tests. Clean up or set up data before the test runs (e.g., using `cy.request` or fixtures).
- **Realistic Data:** Use realistic test data (e.g., via `@faker-js/faker` or specific database seeds) instead of hardcoded mock data when possible.
- **Auto-waiting:** Rely on Cypress's built-in auto-waiting for assertions. Avoid hardcoded `cy.wait(ms)` at all costs.

### Example Step Definitions (`cypress/support/step_definitions/loginSteps.ts`)
```typescript
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('the user is on the login page', () => {
  cy.visit('/login');
});

When('the user logs in with {string} and {string}', (username: string, password: string) => {
  // Using robust selectors instead of fragile CSS classes
  if (username) {
    cy.get('input[name="email"]').type(username); 
  }
  if (password) {
    cy.get('input[name="password"]').type(password);
  }
  cy.get('button[type="submit"]').click();
});

Then('the system should display {string}', (expectedResult: string) => {
  if (expectedResult === 'dashboard') {
    cy.url().should('include', '/dashboard');
    // Verifying actual UI changes, not just URLs
    cy.get('h1').should('contain.text', 'Dashboard'); 
  } else if (expectedResult === 'error_message') {
    cy.get('[role="alert"]').should('be.visible').and('contain.text', 'credenciales');
  }
});
```

## 3. Workflow for Writing Tests

When asked to write a new test, follow this AI-assisted testing workflow:

1. **Understand the User Story:** Analyze the requirements. If it's a new feature, make sure the acceptance criteria are clear. Ask questions if the flow is ambiguous.
2. **Draft Gherkin Scenarios:** Present the `.feature` file to the user for review. Use this as a "Three Amigos" check (Developer, QA, Business). Ensure it avoids technical jargon and follows the declarative approach.
3. **Write Step Definitions:** Once the Gherkin is approved, write the Cypress step definitions matching the application's actual DOM structure using accessible selectors.
4. **Verify Stability:** E2E tests are prone to flakiness. The code provided must be robust. Encourage the user to run the test multiple times to check for race conditions.
5. **Code Review Mentality:** Act as an architect of quality. Avoid generating tests that suffer from "test theater" (tests that pass but don't actually verify business value).
