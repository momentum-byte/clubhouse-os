# ClubhouseOS

ClubhouseOS is a Vercel-ready Next.js mock for a premium social club operating system. It is based on the four supplied research and product briefs covering multi-tenant bookings, cross-tenant wallet and points, smart access, community play, Reclub-style sessions, 6ixpickle-style social-club positioning, and the Games Engine + TV Boards module.

## Included in this mock

- Member home dashboard with connected sport, wellness, dining, and events inventory
- Booking flow for padel, pickleball, wellness, classes, and spaces
- Live King of the Court screen with rounds, court assignments, queue, auto-pairing, and leaderboard
- Community feed with virtual clubs, meets, kudos, and club charts
- Cross-tenant wallet, points tier, rewards, transaction history, and bundles
- QR digital member pass, guest passes, booking-linked access, cameras, lighting, and ice-bath automation states
- Club operations dashboard with revenue, utilisation, tenant performance, facility pulse, and AI insight
- Responsive mobile navigation and layouts

All data and interactions are intentionally mocked in the front-end so stakeholders can click through the experience without credentials or external services.

## Run locally

```bash
pnpm install
pnpm dev
```

Then open `http://localhost:3000`.

## Deploy to Vercel

1. Create a GitHub repository and push this folder.
2. In Vercel, choose **Add New Project** and import the repository.
3. Vercel will detect Next.js automatically. Use the default build command (`next build`) and output settings.
4. Deploy. No environment variables are required for this mock.

## Production follow-up

The next phase would replace the mock state with a multi-tenant Postgres data model and role-based auth, then connect Malaysian payment rails, wallet ledger and settlement, access-control and IoT providers, notifications, media storage, and a background job layer for game rotation and AI recommendations.
