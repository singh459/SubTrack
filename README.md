# 🚀 SubTrack – Smart Subscription Management System

> 💡 A modern full-stack web application to manage subscriptions, track recurring expenses, monitor renewal dates, and make smarter financial decisions.

## 📌 About the Project

SubTrack is a Smart Subscription Management System designed to help users manage all their recurring subscriptions in one place.

It provides a centralized dashboard to track subscription expenses, manage monthly budgets, receive renewal reminders, analyze spending patterns, and discover potential savings.

The main goal of SubTrack is to make subscription management easier, smarter, and more organized.

## ✨ Key Features

### 🔐 1. User Authentication
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected routes and user-specific data.

### 📋 2. Subscription Management
- Add, edit, and delete subscriptions.
- Pause and resume subscriptions.
- Organize subscriptions by category.
- Track monthly, quarterly, and yearly billing cycles.
- Monitor upcoming renewal dates.

### 📊 3. Interactive Dashboard
- View total subscriptions.
- Track estimated monthly and yearly expenses.
- Monitor active, paused, and cancelled subscriptions.
- View upcoming renewals.
- Get a quick overview of subscription activity.

### 📈 4. Analytics and Reports
- Visualize subscription expenses using interactive charts.
- Analyze category-wise spending.
- Export subscription information as CSV.
- Generate PDF reports using the browser's print functionality.

### 💰 5. Budget Manager
- Set a monthly subscription budget.
- Track estimated monthly spending.
- Monitor remaining budget.
- Receive warnings when spending approaches or exceeds the budget.

### 🧠 6. Smart Insights
- Identify the most expensive subscription.
- Analyze category-wise expenses.
- Calculate potential yearly savings from selected subscriptions.
- Make better subscription-related decisions.

### 🔔 7. Renewal Notifications
- View upcoming subscription renewal reminders.
- Configure reminder days for individual subscriptions.
- Track unread notifications.
- Mark notifications as read.

### 👤 8. Profile and Settings
- Update profile information.
- Upload a profile picture.
- Change account password.
- Permanently delete an account with password verification.

### 📱 9. Responsive User Interface
- Modern dark-themed dashboard.
- Sidebar navigation.
- Responsive design for desktop and mobile devices.
- Easy-to-use interface.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| 🎨 Frontend | React.js, Vite, JavaScript, CSS |
| ⚙️ Backend | Node.js, Express.js |
| 🗄️ Database | MongoDB |
| 🔗 ODM | Mongoose |
| 🔐 Authentication | JWT, bcrypt |
| 📊 Charts | Recharts |
| 🌐 API Communication | Fetch API |
| 🧰 Version Control | Git, GitHub |

## 🏗️ Project Architecture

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

## ⚙️ Installation and Setup

### 📌 Prerequisites

Make sure you have installed:

- Node.js and npm
- MongoDB
- Git
- Visual Studio Code

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/singh459/SubTrack.git
```

Navigate to the project directory:

```bash
cd SubTrack
```

### 2️⃣ Backend Setup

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

### 3️⃣ Frontend Setup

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

### 4️⃣ Open the Application

Visit the following URL in your browser:

🌐 http://localhost:5173/

Make sure MongoDB and the backend server are running before using the application.

## 🗄️ Database

SubTrack uses MongoDB with Mongoose for database management.

The database stores:

- 👤 User account information.
- 📋 Subscription details.
- 💰 Monthly budget information.
- 🖼️ Profile information.

Each user's subscriptions and budget are associated with their account.

## 🔒 Security

- Passwords are hashed using bcrypt.
- JWT tokens are used for authentication.
- Protected API routes prevent unauthorized access.
- User-specific data access is enforced through authentication.
- Account deletion requires password verification.
- Environment variables are used for sensitive configuration.

## 🔮 Future Enhancements

- 📧 Email and push notifications.
- 💳 Automatic subscription payment tracking.
- 🤖 AI-powered subscription recommendations.
- 📉 Advanced spending predictions.
- 🔗 Integration with payment platforms.

## 🎯 Project Objective

The objective of SubTrack is to provide a simple and effective platform for managing recurring subscriptions, controlling subscription expenses, and improving financial awareness.

## 👩‍💻 Author

**Shreya Singh**

🔗 GitHub: [@singh459](https://github.com/singh459)

---

⭐ If you find this project interesting, consider giving the repository a star!

**Made with ❤️ using React, Node.js, Express.js, and MongoDB.**
