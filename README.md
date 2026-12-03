# Thai Statement

Public web app to convert digital PDF bank statements from **SCB**, **KBank**, and **KTB** into **CSV** or **Excel**.

- No login or account required
- Digital/text PDFs only (no OCR)
- PDFs are processed in memory and never stored

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173/en](http://localhost:5173/en).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run test` | Run Vitest unit tests |

## Supported banks

- SCB (Siam Commercial Bank)
- KBank (Kasikorn)
- KTB (Krungthai)

Auto-detection runs on PDF text; use the bank dropdown if detection fails.

## Limits

- Max file size: 10 MB (validated locally)
- Max pages: 20
- Max transactions per conversion: 10,000

## Improving parsers

Place sanitized sample PDFs in `tests/fixtures/` and add golden `rows.json` expectations. Parsers live in `src/lib/parse/banks/`.

## Cloudflare build

Run `npm ci` and `npm ci --prefix cloudflare` after a fresh checkout. Then run
`npm run build:cloudflare` to bundle the statically rendered app and the locale
Worker. The build output is under `cloudflare/.cloudflare/output/v1/`.

For local verification, run `npx cf dev` from the `cloudflare` directory after
building the app. The SEO files and localized metadata use
`https://thaistatement.com` as the canonical origin.

## Deploy

Pushing to `master` deploys the `thai-statement` Worker through Workers Builds,
with these settings:

| Setting | Value |
|---------|-------|
| Root directory | `/` |
| Build command | `npm ci --prefix cloudflare && npm run build:cloudflare` |
| Deploy command | `cd cloudflare && npx cf deploy --prebuilt --mode production` |
