# GT Travels Frontend

A React + Vite frontend for a bus travel booking platform with separate customer, operator, and admin flows.

## Project overview

- Customer experience: search buses, select seats, pay, view bookings, and download tickets
- Operator experience: manage buses, schedules, and boarding/dropping points
- Admin experience: manage users, operators, routes, schedules, reports, and system data

## Tech stack

- React 19
- Vite
- React Router
- Bootstrap 5
- Axios
- Lucide icons

## Setup

1. Install dependencies
   - npm install
2. Create a local environment file
   - copy .env.example to .env
3. Start the development server
   - npm run dev

## Environment variables

Create a .env file with:

- VITE_API_BASE_URL=http://localhost:8080/api

## Build

- npm run build

## Recommended next improvements

- Add toast notifications instead of alert dialogs
- Introduce a centralized services layer for API calls
- Add route-level lazy loading for better performance
- Add unit and integration tests with Vitest and React Testing Library
