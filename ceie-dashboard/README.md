# CEIE Dashboard

A comprehensive dashboard application for managing and analyzing economic intelligence, cooperatives, fraud risk, MDM (Master Data Management) intelligence, and regional data.

## Tech Stack

### Frontend
- **Framework:** React 19 + Vite
- **Routing:** React Router DOM
- **Charting:** Recharts
- **Icons:** Lucide React
- **Linting:** Oxlint

### Backend (Server)
- **Framework:** Express.js (Node.js)
- **Database ORM:** Prisma
- **Database:** PostgreSQL
- **Authentication:** JWT (JSON Web Tokens) & bcryptjs
- **Security:** Helmet, CORS, Express Rate Limit
- **Validation:** Zod

## Project Structure

```text
ceie-dashboard/
├── public/             # Static assets
├── server/             # Express backend application
│   ├── middleware/     # Express middlewares (auth, etc.)
│   ├── prisma/         # Prisma schema and migrations
│   ├── routes/         # API route definitions
│   ├── utils/          # Utility functions
│   └── index.js        # Server entry point
├── src/                # React frontend application
│   ├── assets/         # Frontend assets
│   ├── components/     # Reusable React components
│   ├── context/        # React context (e.g., AuthContext)
│   ├── mock/           # Mock data for testing/development
│   ├── pages/          # Dashboard pages (Overview, Fraud, etc.)
│   ├── services/       # API integration services
│   ├── App.jsx         # Main application component
│   └── main.jsx        # Frontend entry point
├── package.json        # Frontend dependencies and scripts
└── vite.config.js      # Vite configuration
```

## Features

- **Secure Authentication:** JWT-based login and protected routes.
- **Economic Overview:** High-level dashboard for economic metrics.
- **Cooperatives Management:** Detailed tracking of cooperatives.
- **Fraud Risk Analysis:** Tools for identifying and analyzing fraud risks.
- **MDM Intelligence:** Master Data Management insights.
- **Regional Intelligence:** Location-based intelligence and metrics.

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- PostgreSQL database

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd ceie-dashboard
   ```

2. **Install Frontend Dependencies:**
   ```bash
   npm install
   ```

3. **Install Backend Dependencies:**
   ```bash
   cd server
   npm install
   ```

4. **Environment Setup:**
   - In the `server` directory, copy `.env.example` to `.env` and configure your PostgreSQL database URL and JWT secret.
   - Example:
     ```env
     DATABASE_URL="postgresql://user:password@localhost:5432/ceie_db"
     JWT_SECRET="your_super_secret_jwt_key"
     PORT=5000
     ```

5. **Database Setup:**
   - From the `server` directory, run Prisma migrations to initialize the database schema:
     ```bash
     npx prisma migrate dev
     npx prisma generate
     ```

### Running the Application

1. **Start the Backend Server:**
   ```bash
   cd server
   npx nodemon index.js
   ```

2. **Start the Frontend Development Server:**
   - In a new terminal from the root `ceie-dashboard` directory:
   ```bash
   npm run dev
   ```

3. **Access the Application:**
   Open your browser and navigate to `http://localhost:5173` (or the port specified by Vite).

## License

Private / Proprietary.
