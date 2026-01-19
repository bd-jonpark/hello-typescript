# Hello TypeScript

TypeScript test project with intentional security defects for Coverity SDLC testing.

## Intentional Defects

- SQL Injection
- Command Injection
- Path Traversal
- Hardcoded Credentials
- Unsafe eval()
- Prototype Pollution

## Build

```bash
npm install
npm run build
```

## Coverity Scan

```bash
coverity scan --project-dir .
```
