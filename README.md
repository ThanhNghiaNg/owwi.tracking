# Nhịp / TrackingApp

Mobile-first, offline-first PWA for tracking daily activities across day, week, month, and year.

## Run

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm test
npm run build
```

Preview production output:

```bash
npm run preview
```

## Current capabilities

- One-tap capture from Today; two-tap capture from any period
- Undo latest capture
- Day/week/month/year aggregation and period navigation
- Seven-day consistency view
- IndexedDB persistence
- Installable PWA/service worker
- Responsive, reduced-motion and keyboard-focus support

Product rationale and future sync architecture: [`PRODUCT.md`](./PRODUCT.md).
Generated design source of truth: [`design-system/trackingapp/MASTER.md`](./design-system/trackingapp/MASTER.md).
