<<<<<<< HEAD
# IPL Matchday

React + Vite ticket booking demo backed by Supabase PostgreSQL.

## Set up Supabase

1. In Supabase, open **Dashboard → SQL Editor → New Query**.
2. Paste the contents of [`supabase-setup.sql`](./supabase-setup.sql) and click **Run**. This creates the tables, sample fixtures, row-level security policies, atomic `book_tickets` function, and Realtime publication for `matches`.
3. In the Supabase project settings, copy the **Project URL** and the **Publishable key** (or legacy `anon` key).
4. Paste those values into `.env.local`:

   ```dotenv
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
   ```

   `.env.local` is ignored by Git. Never put a `service_role` key in this frontend app.

## Run locally

```sh
npm install
npm run dev
```

Restart the Vite server after changing environment variables. Matches load from the `matches` table; ticket bookings call the `book_tickets` RPC, which locks the match row and writes the booking and seat deduction in one transaction.

To verify the live connection, open the app, confirm that fixtures appear, submit a valid booking, and check that the seat count decreases in both the UI and **Table Editor**. Supabase Dashboard → **Database → Replication** should show `matches` enabled for Realtime; the setup script enables it automatically when the `supabase_realtime` publication exists.

## Deploy to GitHub Pages

The included workflow deploys the Vite app from `main` at
`https://mohammedbilalahmed45-007.github.io/ipl-ticket-booking-react/`.

1. Open the GitHub repository → **Settings → Secrets and variables → Actions**.
2. Add these repository secrets:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
3. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Push the changes to `main` or run the **Deploy IPL Matchday to GitHub Pages** workflow manually.

The workflow builds the app with the repository base path, so Vite assets resolve correctly under `/ipl-ticket-booking-react/`.
=======
# ipl-ticket-booking-react
>>>>>>> af5dfac493bae080ce4e61d1d6c865f81aefbc07
