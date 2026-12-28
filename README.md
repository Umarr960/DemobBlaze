# DemoBlaze
Playwright automation testing project using JavaScript and Page Object Model (POM) to test DemoBlaze website functionalities, including login, homepage, and shopping cart.

# DemoBlaze Website Automation Testing

## Project Overview

This project focuses on automating the testing of the [DemoBlaze website](https://www.demoblaze.com/) using **Playwright** and **JavaScript**.

The project follows the **Page Object Model (POM)** design pattern to maintain reusable, organized, and easy-to-maintain test scripts.

## Technologies Used

- JavaScript
- Playwright
- Node.js
- Visual Studio Code
- Page Object Model (POM)

## Project Structure

```text
tests/
 └── demoblaze/
      ├── loginpage.js
      ├── homepage.js
      ├── cartpage.js
      └── pomtest.spec.js
```

## Test Scenarios

The following functionalities are covered:

1. Login functionality
2. Homepage verification
3. Product selection
4. Add products to cart
5. Cart functionality
6. Page navigation

## Key Features

- Automated browser testing using Playwright.
- Page Object Model (POM) implementation.
- Reusable page classes and methods.
- Automated test execution.
- Verification of website functionality.

## Installation and Setup

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Navigate to the project folder**

```bash
cd demoblaze
```

**3. Install dependencies**

```bash
npm install
```

**4. Install Playwright browsers**

```bash
npx playwright install
```

## Run Tests

Run all test cases:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run a specific test file:

```bash
npx playwright test tests/demoblaze/pomtest.spec.js
```

## Application Under Test

Website: https://www.demoblaze.com/

## Author

Umarali Mulla

## Learning Outcomes

- Hands-on experience with Playwright automation.
- Understanding of JavaScript in automation testing.
- Practical implementation of Page Object Model.
- Experience writing and executing automated test cases.

---

**Note:** This project is created for learning and practicing web automation testing.
