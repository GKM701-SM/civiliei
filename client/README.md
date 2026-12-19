# IE(I) Student Chapter Portal — Client

React + Vite frontend for the Institution of Engineers (India) Student Chapter public website and admin portal.

## Scripts

Run these commands from the `client/` directory:

- `npm run dev` — Start the Vite development server (`http://localhost:5173`)
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint across the project

## API Configuration

`src/config/api.js` reads `import.meta.env.VITE_API_URL` and falls back to `http://localhost:5000` if unset.

For production deployments (e.g., Vercel or Netlify), set `VITE_API_URL` in `.env.production` or your hosting provider's environment settings.
