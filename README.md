# RedBridge – Blood Donation Platform

## Project Overview

RedBridge is a blood donation platform that connects blood donors with people who need blood. Users can search for donors, create and manage blood donation requests, contribute funding, and get helpful information through an AI-powered chatbot.

## Live Website

https://redbridge-client.vercel.app/

## GitHub Repository

https://github.com/Mahbubul-417/redbridge-client

## Key Features

- User registration and login with Better Auth.
- Three user roles: Donor, Volunteer, and Admin.
- User profile management.
- Search donors by blood group, district, and upazila.
- Create, view, update, and delete blood donation requests.
- Donor dashboard to manage personal donation requests.
- Volunteer dashboard to manage donation requests.
- Admin dashboard with platform statistics.
- Admin user management, including blocking, unblocking, and role updates.
- Stripe integration for funding.
- AI-powered chatbot using Google Gemini.
- Responsive design for desktop, tablet, and mobile devices.

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- Axios
- Better Auth
- React Hook Form
- Zod
- React Hot Toast
- Sonner
- Lucide React

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Mahbubul-417/redbridge-client.git
```

### 2. Navigate to the Project Directory

```bash
cd redbridge-client
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root directory and add:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_AUTH_URL=http://localhost:5000
```

Make sure the backend server is running locally.

### 5. Start the Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the application for production |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint |

## Backend Repository

https://github.com/Mahbubul-417/redbridge-server

## Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## Author

Md. Mahbubul Haque

GitHub: https://github.com