# ResiFund

**Next.js prototype for exploring climate-resilience projects and simulating an investment workflow.**

I was the sole developer of the website for a team project. I built the public landing experience, project marketplace and detail pages, and the authenticated dashboard, including the simulated wallet and impact views. The repository includes a Firebase App Hosting configuration for the Google Cloud deployment setup.

## Explore the prototype

| Part | Where to look |
| --- | --- |
| Standalone landing-page demo | [Demo/index.html](Demo/index.html) |
| Next.js application routes | [src/app](src/app) |
| Mock application data | [src/lib/mock-db.ts](src/lib/mock-db.ts) |
| Hosting configuration | [apphosting.yaml](apphosting.yaml) |

The project uses **Next.js, React, TypeScript, and Tailwind CSS**. The account and investment flows are simulated. Wallet balances and transactions are demo data. The authentication flow is for demonstration and should not be used to protect real accounts.

## Run locally

With Node.js and npm installed:

```bash
npm ci
npm run dev
```

Open **http://localhost:9002**. The repository also includes a standalone HTML demo in `Demo/`.

```bash
npm run typecheck
```

This is a historical team prototype. Use fictional data when demonstrating it and confirm permission before reusing team photos or materials.
