# IE(I) Student Chapter Portal

Frontend web application for the Institution of Engineers (India) Student Chapter — featuring a public-facing website and an admin portal built with React and Vite.

---

## Project Structure

```
civil wi/
├── client/                  # React + Vite frontend
│   ├── public/              # Static assets (logo.jfif)
│   ├── src/
│   │   ├── components/      # Header, Footer, HeroSlider, AnnouncementTicker, PrivateRoute
│   │   ├── config/          # API base URL configuration (api.js)
│   │   ├── pages/           # Public pages & Admin portal pages
│   │   └── styles/          # Modular CSS (variables, Pages, Admin, HeaderFooter)
│   ├── .env.production      # Production API URL config (VITE_API_URL)
│   ├── package.json
│   └── vite.config.js
│
├── README.md                # This file
```

---

## Prerequisites

- **Node.js v18 or higher** — https://nodejs.org

---

## Quick Start

1. Navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the app in your browser at `http://localhost:5173`.

---

## Environment Configuration

The frontend reads the backend API URL from `VITE_API_URL` in `client/src/config/api.js` (defaulting to `http://localhost:5000` in development).

For production builds, set `VITE_API_URL` in `client/.env.production` (or in your hosting provider's environment variables):

```env
VITE_API_URL=https://your-backend-url.com
```

---

## Public Pages

| Route      | Description                                 |
|------------|---------------------------------------------|
| `/`        | Home — hero slider, announcements, stats    |
| `/about`   | About Us — vision, mission, core values     |
| `/events`  | Events — filterable event cards             |
| `/gallery` | Gallery — categorized photos with lightbox  |
| `/awards`  | Awards — achievement cards                  |
| `/panel`   | Panel — committee member profiles           |
| `/join`    | Join Us — student registration form         |

---

## Admin Portal

| Route              | Description                                      |
|--------------------|--------------------------------------------------|
| `/admin/login`     | Admin sign-in page                               |
| `/admin/dashboard` | Manage registrations, announcements, events, gallery, awards, and panel members |

---

## Build & Deployment

To create a production build:

```bash
cd client
npm run build
```

The static output is generated in `client/dist/` and can be deployed to **Vercel**, **Netlify**, or any static hosting provider (set the root/base directory to `client`, build command to `npm run build`, and output directory to `dist`).

---

## Tech Stack

| Layer     | Technology                         |
|-----------|------------------------------------|
| Framework | React 19, Vite 7                   |
| Routing   | React Router v7                    |
| Styling   | Vanilla CSS (custom design system) |
| Icons     | Lucide React                       |
| Fonts     | Google Fonts (Inter, Outfit)       |
