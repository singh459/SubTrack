# SubTrack – Smart Subscription Management System

A modern full-stack web application that helps users manage their subscriptions, monitor recurring expenses, track renewal dates, and make smarter financial decisions.

## Overview

SubTrack is designed to simplify subscription management by providing a centralized dashboard where users can add, organize, and monitor their recurring subscriptions.

It helps users understand their monthly and yearly subscription expenses, manage budgets, receive renewal reminders, and identify potential savings.

## Features

### 1. User Authentication
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected routes and user-specific data.

### 2. Subscription Management
- Add, edit, and delete subscriptions.
- Pause and resume subscriptions.
- Organize subscriptions by category.
- Track billing cycles: Monthly, Quarterly, and Yearly.
- Monitor upcoming renewal dates.

### 3. Interactive Dashboard
- View total subscriptions.
- Track estimated monthly and yearly spending.
- View active, paused, and cancelled subscriptions.
- Monitor upcoming renewals.

### 4. Analytics and Reports
- Visualize subscription expenses using charts.
- Analyze spending by category.
- Export subscription information as CSV.
- Generate downloadable PDF reports using the browser's print functionality.

### 5. Budget Manager
- Set a monthly subscription budget.
- Track estimated monthly spending.
- Monitor remaining budget.
- Receive warnings when spending approaches or exceeds the budget.

### 6. Smart Insights
- Identify the most expensive subscription.
- Analyze category-wise spending.
- Calculate potential yearly savings from selected subscriptions.

### 7. Renewal Notifications
- View upcoming subscription renewal reminders.
- Configure reminder days for individual subscriptions.
- Track unread notifications.
- Mark notifications as read.

### 8. Profile and Settings
- Update profile information.
- Upload a profile picture.
- Change account password.
- Permanently delete an account with password verification.

### 9. Responsive User Interface
- Modern dark-themed dashboard.
- Sidebar navigation.
- Responsive layout for desktop and mobile devices.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT, bcrypt |
| Charts | Recharts |
| API Communication | Fetch API |
| Version Control | Git, GitHub |

## Project Architecture

```text
SubTrack/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── Analytics.jsx
│   │   └── Layout.jsx
│   ├── public/
│   ├── package.json
│   └── index.html
│
└── README.md
```

*Note: This is a simplified overview of the project structure.*

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js and npm
- MongoDB
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/singh459/SubTrack.git
```

Navigate to the project directory:

```bash
cd SubTrack
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27018/subtrack
JWT_SECRET=your_secure_secret_key
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

### 4. Open the Application

Visit:

```text
http://localhost:5173/
```

Make sure MongoDB and the backend server are running before using the application.

## Database

SubTrack uses MongoDB with Mongoose for data storage.

The database stores:
- User account information.
- Subscription details.
- Monthly budget information.
- Profile information.

Each user's subscriptions and budget are associated with their account.

## Security

- Passwords are hashed using bcrypt.
- JWT tokens are used for authentication.
- Protected API routes prevent unauthorized access.
- User-specific data access is enforced through authentication.
- Account deletion requires password verification.
- Environment variables are used for sensitive configuration.

## Future Enhancements

- Automatic subscription payment tracking.
- Email and push notifications.
- Subscription recommendations.
- Advanced spending predictions.
- Integration with payment platforms.

## Project Objective

The main objective of SubTrack is to provide a simple and effective platform for managing recurring subscriptions, controlling subscription expenses, and improving financial awareness.

## Author

**Shreya Singh**

GitHub: [@singh459](https://github.com/singh459)

---

⭐ If you find this project interesting, consider giving the repository a star!
