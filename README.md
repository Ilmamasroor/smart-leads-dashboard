# Smart Leads Dashboard

A full-stack Lead Management Dashboard built with the MERN stack with TypeScript, TailwindCSS, and JWT authentication.

## Features

- JWT Authentication (Register, Login, Protected Routes)
- Role-Based Access Control (Admin & Sales User)
- Leads Management (Create, Read, Update, Delete)
- Advanced Filtering (Status, Source, Search, Sort)
- Debounced Search
- Backend Pagination (10 records per page)
- CSV Export (Admin only)
- Responsive UI with TailwindCSS
- Docker Setup

## Tech Stack

**Frontend:** React.js, TypeScript, TailwindCSS, React Router, Axios

**Backend:** Node.js, Express.js, TypeScript, MongoDB, Mongoose, JWT, bcrypt

## Getting Started

### Prerequisites

- Node.js v18+
- MongoDB
- Docker (optional)

### Without Docker

1. Clone the repository

        git clone https://github.com/Ilmamasroor/smart-leads-dashboard.git
        cd smart-leads-dashboard

2. Setup Backend

        cd server
        npm install
        cp .env.example .env
        npm run dev

3. Setup Frontend

        cd client
        npm install
        npm run dev

4. Open browser at http://localhost:3000

### With Docker

        docker-compose up --build

Open http://localhost:3000

## Environment Variables

Create a `.env` file in the `server` folder based on `.env.example`:

        PORT=5000
        MONGO_URI=mongodb://localhost:27017/smartleads
        JWT_SECRET=your_jwt_secret_key_here
        JWT_EXPIRES_IN=7d

## API Documentation

### Auth Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |

### Leads Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/leads | Get all leads with filters |
| GET | /api/leads/:id | Get single lead |
| POST | /api/leads | Create lead |
| PUT | /api/leads/:id | Update lead |
| DELETE | /api/leads/:id | Delete lead |
| GET | /api/leads/export | Export leads as CSV |

### Query Parameters for GET /api/leads

| Parameter | Type | Description |
|-----------|------|-------------|
| status | string | New, Contacted, Qualified, Lost |
| source | string | Website, Instagram, Referral |
| search | string | Search by name or email |
| sort | string | latest or oldest |
| page | number | Page number (default: 1) |
| limit | number | Records per page (default: 10) |

## Default Accounts

| Email | Password | Role |
|-------|----------|------|
| ilma@test.com | 123456 | Admin |
| rahul@test.com | 123456 | Sales |

## Project Structure

        smart-leads-dashboard/
        ├── client/
        │   ├── src/
        │   │   ├── api/
        │   │   ├── components/
        │   │   ├── context/
        │   │   ├── pages/
        │   │   ├── types/
        │   │   └── utils/
        │   └── Dockerfile
        ├── server/
        │   ├── src/
        │   │   ├── controllers/
        │   │   ├── middleware/
        │   │   ├── models/
        │   │   ├── routes/
        │   │   └── types/
        │   ├── .env.example
        │   └── Dockerfile
        ├── docker-compose.yml
        └── README.md

## Author

Ilma Masroor - [github.com/Ilmamasroor](https://github.com/Ilmamasroor)