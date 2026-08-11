# Funded For You — Frontend

Web client for **Funded For You**, a comparison platform for proprietary trading firms. Traders browse and compare prop firms across the Forex and Futures markets, while administrators manage the underlying catalog from a built-in dashboard.

## What it does

- **Firm discovery** — browse prop firms, open a firm profile, and review its challenges, announcements and exclusive offers
- **Comparison tools** — spread tables, challenge listings, best sellers and high impact news
- **Two markets** — the same experience is served for Forex and Futures through the `/[type]` routes
- **Accounts** — signup with email verification, login, password reset, profile management and an onboarding survey
- **Messaging** — real-time conversations backed by Socket.io
- **Admin overview** — manage users, brokers, platforms and payment methods
- **Bilingual** — English and Arabic with full right-to-left support

## Tech stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS 4, shadcn/ui (New York), Radix primitives, Framer Motion
- **State & data:** Redux Toolkit, RTK Query, redux-persist
- **Auth:** JWT access/refresh tokens stored in cookies, with automatic refresh in the RTK Query base query
- **Forms:** react-hook-form with Zod schemas
- **i18n:** next-intl (`en`, `ar`)
- **Realtime:** socket.io-client
- **Editors:** Lexical and TipTap for rich content

## Project structure

```
funded-for-you-frontend/
├── messages/                  # Translation catalogs: en.json, ar.json
└── src/
    ├── app/
    │   ├── api/getCountry/    # Route handler for geo lookup
    │   └── [locale]/
    │       ├── (auth)/auth/           # sign-in, sign-up, verify-email,
    │       │                          # check-email, forget/reset-password
    │       ├── (commonLayout)/        # Default market pages
    │       │   ├── (otherLayout)/     # about, challenges, spreads, contact,
    │       │   │                      # best-sellers, exclusive-offers,
    │       │   │                      # high-impact-news, how-it-works, messages
    │       │   └── (simpleLayout)/    # faq, profile, firms/[slug]/...
    │       ├── (features)/[type]/     # Same pages scoped to forex | futures
    │       ├── (onboarding)/          # Post-signup survey
    │       ├── (overview)/overview/   # Admin: user, broker, platform and
    │       │                          # payment-method management
    │       └── coming-soon/
    ├── components/            # Feature components + shadcn primitives in ui/
    ├── redux/                 # RTK Query APIs and store setup
    ├── schema/                # Zod form schemas
    ├── i18n/                  # next-intl routing and request config
    ├── lib/                   # Axios instance, socket client, helpers
    ├── config.ts              # Resolves the backend URL from env
    ├── proxy.ts               # Locale middleware + IP rate limiting
    └── hooks/ data/ types/ utils/ styles/ assets/
```

## Prerequisites

- **Node.js** 20 LTS or newer, with npm
- **Git**
- A running **Funded For You backend** — see the sibling `funded-for-you-backend` project

## Run it on your machine

### 1. Get the code

```bash
git clone <repository-url>
cd funded-for-you-frontend
```

### 2. Start the backend first

This app fetches firms, offers and session data from the API on first render. Follow the setup guide in `funded-for-you-backend` and confirm it responds at <http://localhost:5000>. You can also point at an already deployed API instead.

### 3. Create your environment file

```bash
cp .env.example .env     # macOS/Linux
copy .env.example .env   # Windows
```

### 4. Point the app at your backend

Open `.env` and set all three URLs to the origin where your API is running. The defaults assume `http://localhost:5000`. Use the origin only — the client appends `/api/v1` on its own.

### 5. Install dependencies

```bash
npm install
```

### 6. Start the development server

```bash
npm run dev
```

### 7. Open the app

Visit <http://localhost:3000>. You will be redirected to the default locale at `/en`. Arabic is available at `/ar` and renders right-to-left.

### Running a production build locally

```bash
npm run build
npm run start
```

## Environment variables

Copy [.env.example](.env.example) to `.env` and set the following. All three are `NEXT_PUBLIC_*`, so they are inlined into the browser bundle — never put secrets here.

| Variable                          | Used by                                    | Purpose                                                  |
| --------------------------------- | ------------------------------------------ | -------------------------------------------------------- |
| `NEXT_PUBLIC_BASE_SERVER_URL_DEV` | [src/config.ts](src/config.ts)             | API origin when `NODE_ENV=development`                    |
| `NEXT_PUBLIC_BASE_SERVER_URL`     | [src/config.ts](src/config.ts)             | API origin for production builds                          |
| `NEXT_PUBLIC_SERVER_URL`          | [src/lib/socket.ts](src/lib/socket.ts)     | Socket.io server origin for real-time messaging           |

Changes to `.env` require restarting the dev server.

## Scripts

| Command           | What it does                          |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Start the development server on :3000 |
| `npm run build`   | Create a production build             |
| `npm run start`   | Serve the production build            |
| `npm run lint`    | Run ESLint                            |

## Troubleshooting

| Symptom                                     | Fix                                                                            |
| ------------------------------------------- | ------------------------------------------------------------------------------ |
| Pages load but no data appears              | Confirm the backend is running and the `NEXT_PUBLIC_*` URLs match its origin    |
| Requests fail with a CORS error             | Add `http://localhost:3000` to the CORS allowlist in the backend's `src/app.ts` |
| Environment changes have no effect          | Restart `npm run dev`; `NEXT_PUBLIC_*` values are baked in at build time        |
| Port 3000 already in use                    | Run `npm run dev -- -p 3001` and update the backend CORS allowlist              |

## Related

- `funded-for-you-backend` — the Express API that powers this client.
