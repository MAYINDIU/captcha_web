# Earning Management Admin Dashboard

React + Vite + TypeScript + TanStack Query admin dashboard starter built from the provided admin design and Postman collection.

## Included
- Gradient login page
- Premium admin shell with dark sidebar and topbar
- Dashboard overview
- Users management
- Withdrawals management
- Verification requests
- Captcha task creation
- Chats and admin reply UI
- Transactions ledger and create transaction form
- Content management
- Notifications center
- Protected routes and token persistence
- Axios API client with bearer token injection
- TanStack Query data fetching and invalidation

## Tech
- React
- Vite
- TypeScript
- TanStack Query
- Axios
- Tailwind CSS
- React Hook Form + Zod
- Recharts
- Lucide React

## Setup
1. Extract the zip.
2. Open the folder in terminal.
3. Run `yarn install`
4. Copy `.env.example` to `.env`
5. Update `VITE_API_BASE_URL`
6. Run `yarn dev`
7. Build with `yarn build`

## Default API Base URL
`http://127.0.0.1:8000`

## Default Admin Login Seed from Postman
- login: `admin@example.com`
- password: `password`

## Notes
- Some backend response shapes may differ by project. The app uses tolerant `data.data ?? data` extraction for easier integration.
- If any table column names differ in your Laravel API, update the mappings inside the page files.
- Notification endpoints in the collection are under `/api/notifications`; the admin UI uses them with the current bearer token.
