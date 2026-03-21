# Digital Clutter AI Backend Guide

This backend is written to match the screens in your Stitch export. The goal is not only to "make APIs", but to keep the code readable enough that you can learn from it.

## 1. How the backend is organized

- `src/app.js`
  This creates the Express app, turns on middleware, and mounts all routes.
- `src/server.js`
  This starts the app and connects MongoDB.
- `src/models`
  These files define what data looks like in MongoDB.
- `src/controllers`
  These files contain the actual backend logic for each feature.
- `src/routes`
  These files connect URL paths to controller functions.
- `src/middleware`
  These files run before controllers, for example auth and error handling.
- `src/utils`
  These are shared helper functions like password hashing and token creation.
- `src/scripts/seedDemo.js`
  This fills the database with demo data so the frontend has something real to show.

## 2. Which route powers which screen

- Login / signup screen
  Uses `/api/auth/register`, `/api/auth/login`, `/api/auth/me`, `/api/auth/logout`
- Dashboard screen
  Uses `/api/dashboard/overview`
- Files screen
  Uses `/api/files`, `/api/files/folders/summary`, `/api/files/:id`
- Upload screen
  Uses `POST /api/files`
- Search screen
  Uses `/api/search`
- Notifications screen
  Uses `/api/notifications` and `/api/notifications/:id/read`
- Analytics screen
  Uses `/api/analytics/overview`
- Profile screen
  Uses `/api/profile`
- Settings screen
  Uses `/api/settings`
- Support screen
  Uses `/api/support/resources` and `POST /api/support/tickets`

## 3. Step-by-step flow for one request

Example: loading the dashboard

1. The frontend sends a request to `GET /api/dashboard/overview`.
2. The request includes `Authorization: Bearer <token>`.
3. `authMiddleware.js` checks that token and loads the user.
4. `dashboardRoutes.js` sends the request to `dashboardController.js`.
5. `dashboardController.js` reads the user's files and notifications from MongoDB.
6. The controller calculates totals like storage used, AI tag count, and duplicates.
7. The backend returns JSON the frontend can render.

## 4. The data models in simple words

- `User`
  Stores the account, profile, settings, subscription, and integrations.
- `FileItem`
  Stores uploaded file metadata like name, type, folder, size, tags, and AI status.
- `Notification`
  Stores activity feed cards and alerts.
- `SupportTicket`
  Stores messages sent from the support form.

## 5. How auth works here

To keep the project simple, this version uses:

- Node's built-in `crypto` for password hashing
- A signed token helper in `src/utils/token.js`
- A `sessionVersion` field on the user

Why this is beginner-friendly:

- No extra auth package needed
- You can trace the whole login flow in a few files
- Logging out works by changing `sessionVersion`, which invalidates old tokens

## 6. How to run it

1. Make sure MongoDB is running locally on `mongodb://127.0.0.1:27017/digital-clutter-ai`
2. Run:

```bash
npm run seed
```

3. Start the backend:

```bash
npm run dev
```

4. Demo login:

- Email: `elena.r@editorial-clutter.ai`
- Password: `Curator@123`

## 7. Good files to read first

If you want to understand the backend gradually, read in this order:

1. `src/app.js`
2. `src/routes/authRoutes.js`
3. `src/controllers/authController.js`
4. `src/middleware/authMiddleware.js`
5. `src/models/User.js`
6. `src/routes/dashboardRoutes.js`
7. `src/controllers/dashboardController.js`
8. `src/models/FileItem.js`

That order will help the app feel much less overwhelming.
