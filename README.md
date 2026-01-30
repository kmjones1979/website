# Snack Vend

A **snack vending machine** web app built with Next.js and ShadCN UI. Browse snacks, add them to your cart, and "vend" to get a fun confirmation—styled like a retro vending machine with an amber/stone theme and dark mode support.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat-square&logo=tailwind-css)
![ShadCN UI](https://img.shields.io/badge/ShadCN%20UI-New%20York-000000?style=flat-square)

---

## Features

- **Snack catalog** — 12 snacks with names, prices, slot codes (A1–C4), and emoji icons
- **Cart** — Add multiple items, see live total, clear cart
- **Vend flow** — Click "Vend" to dispense; a dialog confirms your snack
- **Responsive layout** — Grid of snack cards that works on mobile and desktop
- **Theme** — Amber/stone vending-machine look with light and dark mode

---

## Tech Stack

| Layer      | Technology                                                                       |
| ---------- | -------------------------------------------------------------------------------- |
| Framework  | [Next.js 16](https://nextjs.org) (App Router)                                    |
| UI Library | [React 19](https://react.dev)                                                    |
| Language   | [TypeScript](https://www.typescriptlang.org)                                     |
| Styling    | [Tailwind CSS 4](https://tailwindcss.com)                                        |
| Components | [ShadCN UI](https://ui.shadcn.com) (new-york style): Button, Card, Badge, Dialog |
| Primitives | [Radix UI](https://www.radix-ui.com) (Dialog, Slot)                              |
| Icons      | [Lucide React](https://lucide.dev)                                               |
| Utilities  | `class-variance-authority`, `clsx`, `tailwind-merge`, `tw-animate-css`           |

---

## Prerequisites

- **Node.js** 18+
- **npm**, **yarn**, **pnpm**, or **bun**

---

## Getting Started

### Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Run the development server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm run start
# or
yarn build && yarn start
```

### Lint

```bash
npm run lint
# or
yarn lint
```

---

## Project Structure

```
website/
├── public/                 # Static assets
├── src/
│   ├── app/
│   │   ├── globals.css     # Global styles, Tailwind, ShadCN theme
│   │   ├── layout.tsx      # Root layout and metadata
│   │   └── page.tsx        # Home page (renders VendingMachine)
│   ├── components/
│   │   ├── ui/             # ShadCN components
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   └── dialog.tsx
│   │   └── vending-machine.tsx   # Main vending machine UI
│   ├── data/
│   │   └── snacks.ts       # Snack catalog (type + list)
│   └── lib/
│       └── utils.ts        # cn() and other helpers
├── components.json         # ShadCN CLI config
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts      # (if present)
└── tsconfig.json
```

---

## Snack Catalog

Snacks are defined in `src/data/snacks.ts`. Each item has:

- **id** — Unique string
- **name** — Display name
- **price** — USD (number)
- **emoji** — Icon used on the card
- **slot** — Vending slot code (e.g. `A1`, `B2`, `C4`)

| Slot | Snack         | Price |
| ---- | ------------- | ----- |
| A1   | Classic Chips | $1.50 |
| A2   | Chocolate Bar | $2.00 |
| A3   | Gummy Bears   | $1.25 |
| A4   | Peanut M&Ms   | $1.75 |
| B1   | Trail Mix     | $2.25 |
| B2   | Popcorn       | $1.50 |
| B3   | Pretzels      | $1.25 |
| B4   | Cookies       | $2.00 |
| C1   | Granola Bar   | $1.75 |
| C2   | Skittles      | $1.50 |
| C3   | Rice Krispies | $1.25 |
| C4   | Nut Mix       | $2.50 |

Edit `src/data/snacks.ts` to add, remove, or change snacks.

---

## How to Use the App

1. **Browse** — Scroll the grid of snack cards (slot code, emoji, name, price).
2. **Add to cart** — Click "Add to cart" on any snack; the cart bar updates with count and total.
3. **Adjust** — Use "Clear cart" to remove all items.
4. **Vend** — Click "Vend" to "dispense"; a dialog shows "Enjoy your snack!" for the last item in the cart, then the cart is cleared.

---

## Deploy

### Vercel (recommended)

[Deploy with Vercel](https://vercel.com/new) and link this repo. Build command: `npm run build` (or `yarn build`). Output: Next.js default.

### Other platforms

Run `npm run build` and use `npm run start` (or your host’s Node start command). Ensure Node.js 18+ is available.

---

## License

This project is for demonstration. Use and modify as you like.
