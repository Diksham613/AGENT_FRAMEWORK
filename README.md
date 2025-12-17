# Playwright TypeScript POM Example

This repository contains a minimal Playwright + TypeScript test framework using the Page Object Model (POM).

Quick start

1. Install dependencies:

```powershell
npm install
npx playwright install
```

2. Run tests:

```powershell
npm test
```

Files added

- `playwright.config.ts` - Playwright configuration
- `tsconfig.json` - TypeScript configuration
- `pages/*` - Page Object Model classes
- `tests/*` - Example test using the POM

Next steps

- Replace baseURL in `playwright.config.ts` with your application URL
- Update selectors in `pages` to match your app
- Add more page objects and tests
