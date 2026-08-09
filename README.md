# LV8 Tees — Custom T-Shirt Studio

A polished Next.js e-commerce experience for building, customizing, and ordering branded t-shirts. This repository includes a working product catalog, customer login, design studio, cart flow, and order preview pages.

## Demo
- **Live Link:** https://custom-tshirt-studio.vercel.app/
- **Live preview:** run locally at `http://localhost:3000`
- **Repository:** https://github.com/nonehxrry/custom-tshirt-studio

## Key Features

- Next.js App Router with server and client components
- Prisma ORM for database access
- User authentication and signup flows
- Product browsing and detail pages
- Custom t-shirt design studio with preview controls
- Shopping cart and order summary workflow
- Responsive dark UI and reusable component library

## Tech Stack

- Next.js
- React
- TypeScript
- Prisma
- SQLite
- CSS Modules / globals

## Prerequisites

- Node.js 18 or newer
- npm (or yarn/pnpm)

## Setup

1. Clone the repository:

```bash
git clone https://github.com/nonehxrry/custom-tshirt-studio.git
cd custom-tshirt-studio
```

2. Install dependencies:

```bash
npm install
```

3. Create the environment file:

```bash
cp .env.example .env
```

If `.env.example` does not exist, create `.env` with these values:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="replace-with-a-secure-secret"
NEXTAUTH_URL="http://localhost:3000"
```

4. Generate Prisma client and prepare the database:

```bash
npx prisma generate
npx prisma db push
```

> If you want to reset the database and apply migrations again, use `npx prisma migrate reset`.

## Environment Variables

The app requires these variables in `.env`:

- `DATABASE_URL` — database connection string, for local development use `file:./dev.db`
- `JWT_SECRET` — a long random secret used for authentication tokens
- `NEXTAUTH_URL` — the app URL during development and deployment

Example:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secure-random-secret"
NEXTAUTH_URL="http://localhost:3000"
```

## Running Locally

Start the development server:

```bash
npm run dev
```

Open the browser at:

```text
http://localhost:3000
```

The app reloads automatically when you edit files.

## Project Structure

- `app/` — Next.js App Router pages and layout
- `public/` — static assets, including screenshots and icons
- `prisma/` — schema, migrations, and database configuration
- `src/components/` — shared UI components
- `src/context/` — app state and auth context
- `src/lib/` — helper libraries and data utilities

## Screenshots

The screenshots are available in `public/screenshots` and are embedded below for reviewer convenience.

<p float="left">
  <img src="public/screenshots/home-page.png" alt="Home Page" width="320" />
  <img src="public/screenshots/products-page.png" alt="Products Page" width="320" />
  <img src="public/screenshots/templates-page.png" alt="Templates Page" width="320" />
</p>

<p float="left">
  <img src="public/screenshots/login-page.png" alt="Login Page" width="320" />
  <img src="public/screenshots/customize-page.png" alt="Customize Page" width="320" />
  <img src="public/screenshots/order-page.png" alt="Order Page" width="320" />
</p>

## How the App Works

### Authentication

The app uses user login and signup pages to authenticate customers before saving designs or placing orders. Auth state is managed by a client-side context.

### Product Flow

- Users can browse the product catalog
- Select a t-shirt design or template
- Customize colors, layout, and text
- Add the design to the cart
- Review the order summary before checkout

## Deployment

This repository is ready to deploy on Vercel.

1. Import the GitHub repository into Vercel.
2. Set the same environment variables in the Vercel dashboard.
3. Deploy the `main` branch.

## Additional Notes

- `public/screenshots/` contains the visible preview images used in this README.
- `prisma/` stores database migrations and the SQLite database file.
- The app is configured to run using `npm run dev` but also supports standard Next.js deployment flows.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Vercel Deployment](https://nextjs.org/docs/deployment)
