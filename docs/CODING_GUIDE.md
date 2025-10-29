# Node.js Best Practices & Architecture Guide

This document summarizes best practices and recommendations for Node.js projects, ensuring clean, maintainable, and consistent code.

---

## 1. Recommended Project Structure

```plaintext
/project
├── src
│   ├── controllers/   # Endpoint business logic
│   ├── routes/        # Route definitions
│   ├── services/      # Reusable business logic
│   ├── models/        # Data schemas / ORM
│   └── utils/         # Utility functions
├── tests/             # Unit & integration tests
├── config/            # Environment / DB config
├── scripts/           # Utility scripts (seed, migration)
├── package.json
└── README
```

> Clear structure makes code review and maintenance easier.

---

## 2. Naming Conventions

- JS files: `camelCase.js` or `kebab-case.js`
- Variables & functions: `camelCase`
- Classes: `PascalCase`
- Constants: `UPPER_CASE`

---

## 3. Dependency Management

- Always use a **package-lock.json** to ensure version consistency.
- Separate dependencies:
  - `dependencies`: required to run the app
  - `devDependencies`: for development (tests, lint, build)
- Avoid committing dependencies directly.

---

## 4. Code Best Practices

### Variables & Constants
```js
const port = 3000; // never use var
```

### Error Handling

Always use try/catch for async code.

Return clear error messages in APIs.

### Comments

Explain why, not how.

Prefer readable code over comments to explain complex logic.

##5. Recommended Architecture

Separate controllers / services / models for clear responsibilities.

Controllers should not contain business logic.

Services encapsulate reusable logic.

Utils contain generic functions (formatting, validation, etc.).

Add unit tests for critical functions.