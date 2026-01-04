# Costco Food Court App

A production-grade Next.js web application reimagining the Costco Food Court experience.

## Features

- **Mobile Ordering**: Browse menu, add to cart, schedule pickup.
- **Order Tracking**: Real-time status updates (Preparing -> Ready).
- **Rewards System**: Earn points ($1 = 1 point), unlock free items.
- **Scavenger Hunt**: In-store game to find deals and scan QR codes.
- **Staff Dashboard**: Manage active orders and kitchen workflow.
- **Admin Console**: Metrics, demo reset, and system overview.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: SQLite with Prisma ORM
- **Styling**: Tailwind CSS + Shadcn/UI
- **State**: Zustand (Client) + Server Actions

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup Database**
   ```bash
   npx prisma generate
   npx prisma db push
   npx tsx prisma/seed.ts
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Access the App**
   Open http://localhost:3000

## Demo Guide

1. **Login**: You are automatically logged in as a "Demo Member".
2. **Order Food**: Go to **Menu**, add items, proceed to **Cart**, and Place Order.
3. **Track Order**: View your active order in **Orders** tab.
4. **Staff View**: Go to `/staff/orders` (or link from Admin) to mark order as Ready/Picked Up.
5. **Hunt**: Go to **Scan & Hunt**, start "Warehouse Adventure", and "Simulate Scan" for checkpoints.
6. **Admin**: Go to `/admin` to see metrics and **Reset Demo Data**.

## Architecture

- **Server-First**: Uses React Server Components for heavy lifting.
- **Type Safety**: End-to-end type safety with TypeScript and Prisma.
- **Performance**: Static rendering where possible, dynamic for user data.

## License

MIT
# costco-food-court
# costco-food-court
# costco-food-court
# costco-food-court
