# Pharmacy Management Web App (Frontend)

React + Vite + Tailwind CSS + Framer Motion + Recharts. Mock data only (no backend).

## Features
- Patient, Pharmacist, Admin dashboards
- Glassmorphism UI with blue/white gradients
- Inventory, prescriptions, orders, carts
- Charts: sales summary, category mix, revenue
- Smooth animations (Framer Motion)

## Tech Stack
- React 18, React Router 6
- Vite
- Tailwind CSS
- Framer Motion
- Recharts

## Getting Started

1. Install dependencies
```bash
npm install
```

2. Start dev server
```bash
npm run dev
```

3. Open the app
- Vite will print a local URL, typically: http://localhost:5173/

## Project Structure
- `src/App.jsx`: Routes
- `src/components/Navbar.jsx`: Top navigation
- `src/pages/`: Landing, Login, and role dashboards
- `src/data/mock.js`: Pharmacies, medicines, prescriptions, orders
- `tailwind.config.js`, `postcss.config.js`: Tailwind setup

## Notes
- All actions (login, checkout, approve, etc.) are mock-only and update in-memory state.
- Styling follows the Telemedicine theme: blue/white gradients, glass cards, soft shadows.
