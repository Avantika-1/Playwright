# SECP Coding Challenge - Playwright (Test Automation)
**Duration: 60 Minutes (55 min working + 5 min review) | Language: TypeScript (Playwright)**

---

## Welcome to the Playwright Test Automation Assessment!

This assessment is designed to evaluate your practical skills in **test automation**, **Playwright**, **Page Object Model**, and **end-to-end testing**. You will be working on a single E2E scenario themed around an **Employee Management System**.

---

## Where to Write Your Code

All the necessary files and folder structure are provided in your workspace. You only need to implement the automation logic in the spec file and page objects. Do not modify the test case descriptions or the framework structure.

Here is exactly where you will be writing your code:

- **Spec file:** `tests/employeeE2E.spec.ts` — implement the E2E test flow
- **Page Objects:** `page-objects/AddEmployeePage.ts` — add locators and actions for the page
- **Test Data:** `test-data/` — store static test data as JSON
- **Utilities:** `utils/DataGenerator.ts` — use for generating random test data

---

## Assessment Structure

### The Challenge — Employee E2E Flow *(Recommended: 55 minutes)*

Refer to [`employee-crud.md`](scenarios/employee-crud.md) for the full test case details.

**Objective:** Read and understand the test cases and implement an E2E automation script covering:

| # | Test Case | Description |
|---|-----------|-------------|
| HRM_01 | Create Employee | Login as Admin, create a new employee with login credentials |
| HRM_02 | Valid Employee Login | Verify the newly created employee can log in |

---

## How to Run Your Tests

Open the terminal in your IDE and run the following commands:

```bash
npm install               # Install dependencies
npx playwright install    # Install browsers
```
Open the terminal in your IDE and run the following commands to run the scripts:

```bash
# Run with browser visible. Each test runs 5 times to verify stability — 2 tests × 5 runs = 10 total.
npm run test:headed -- tests/employeeE2E.spec.ts --repeat-each=5 --workers=1
npm run report   # Open HTML test report
```

> ✅ The console output will display **10 passed**

> ⚠️ **Note:** This is a shared demo environment (`opensource-demo.orangehrmlive.com`). Response times may vary. A generous `actionTimeout` of 60s is already configured in `playwright.config.ts` to account for any slowness.

## Rules & Guidelines

- **Pattern:** Follow the Page Object Model — no locators allowed in spec files
- **Test Data:** Store static data in `test-data/`, generate dynamic data via `utils/DataGenerator.ts`
- **Hooks:** Handle login in `beforeEach` and browser teardown in `afterEach`
- **Integrity:** Do not use external AI tools unless stated by the proctor
- **Code Modifications:** Only add code in the designated areas — do not modify the framework config or existing utilities
- **Evaluation Criteria:** You are evaluated on correct test logic, proper POM design, clean & readable code, effective use of assertions, and appropriate use of waits
- **Explanation:** Be prepared to explain your approach and solution after the assessment

---

## Submission

After completing the challenge, inform the representative that you have finished.

**Good luck! We're looking forward to seeing how you approach this challenge. Remember, clarity, efficiency, and correctness are key.**
