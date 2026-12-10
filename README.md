# 💳 SubTrack – Smart Subscription Management System

A full-stack web application designed to help users manage their subscriptions, monitor recurring expenses, track renewal dates, and make smarter financial decisions.

SubTrack provides a centralized dashboard where users can organize their subscriptions, manage monthly budgets, analyze spending patterns, and receive renewal reminders.

## 🚀 Features

### 🔐 User Authentication
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Profile management.
- Profile picture upload.
- Change password functionality.

### 💳 Subscription Management
- Add new subscriptions.
- Edit and delete subscriptions.
- Pause and resume subscriptions.
- Manage subscription categories.
- Track billing cycles: Monthly, Quarterly, and Yearly.
- Set renewal dates and reminder preferences.
- Search and filter subscriptions.

### 📊 Dashboard & Analytics
- View total subscriptions.
- Monitor monthly recurring expenses.
- Calculate yearly subscription expenses.
- Visualize subscription spending using charts.
- View category-wise spending breakdown.
- Track upcoming renewals.

### 🔔 Notification System
- Renewal notifications based on subscription dates.
- Customizable reminder days.
- Unread notification count.
- Mark individual notifications as read.
- Mark all notifications as read.

### 💰 Monthly Budget Manager
- Set a monthly subscription budget.
- Track monthly subscription expenses.
- View remaining budget.
- Monitor budget utilization.
- Receive warnings when spending approaches or exceeds the budget.

### 🧠 Smart Subscription Insights
- Identify the most expensive subscription.
- Estimate potential yearly savings from selected subscriptions.
- View category-wise spending insights.
- Get smart recommendations to manage recurring expenses.

### 📥 Reports & Downloads
- Export subscription reports in CSV format.
- Generate PDF reports.
- View subscription details and spending summaries.

### 📱 Responsive Design
- Modern and user-friendly interface.
- Responsive dashboard layout.
- Sidebar navigation.
- Designed for desktop and mobile screens.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling |
| JavaScript | Application logic |
| JWT | Authentication |
| bcrypt | Password hashing |
| Recharts | Analytics and charts |
| CSS | Styling and responsive design |
| Git & GitHub | Version control |

## 🏗️ Project Architecture

```text
SubTrack/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── budgetController.js
│   │   └── subscriptionController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Subscription.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── budgetRoutes.js
│   │   └── subscriptionRoutes.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── Analytics.jsx
│   │   ├── Layout.jsx
│   │   ├── Sidebar.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

Follow these steps to run SubTrack locally.

### 1. Clone the Repository

```bash
git clone https://github.com/singh459/SubTrack.git
```

### 2. Navigate to the Project

```bash
cd SubTrack
```

### 3. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/subtrack
JWT_SECRET=your_secret_key
```

Make sure MongoDB is running before starting the backend.

Start the backend:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

### 4. Set Up the Frontend

Open a new terminal:

```bash
cd SubTrack/frontend
npm install
```

Create a `.env` file inside the `frontend` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the application in your browser:

`http://localhost:5173`

## 🗄️ Database

SubTrack uses MongoDB to store application data.

The main collections are:

**Users**
- Name
- Email
- Password (hashed)
- Profile picture
- Monthly budget

**Subscriptions**
- User ID
- Subscription name
- Amount
- Billing cycle
- Category
- Start date
- Next renewal date
- Status
- Reminder days

Mongoose is used to define schemas and interact with MongoDB.

## 🧮 Expense Calculation

SubTrack calculates estimated monthly expenses based on the selected billing cycle.

- Monthly: Amount ÷ 1
- Quarterly: Amount ÷ 3
- Yearly: Amount ÷ 12

Estimated yearly expense = Monthly equivalent × 12.

These calculations help users understand their recurring subscription commitments.

## 🔒 Security

- Passwords are hashed using bcrypt.
- JWT is used to authenticate protected routes.
- Environment variables are used for sensitive configuration.
- `.env` files and `node_modules` are excluded through `.gitignore`.

## 🎯 Project Objective

The main objective of SubTrack is to help users gain better control over their recurring subscription expenses.

With multiple subscriptions across entertainment, music, education, fitness, software, and other categories, users may lose track of their spending and renewal dates.

SubTrack solves this problem by providing one platform to manage subscriptions, monitor expenses, set budgets, and identify potential savings.

## 🔮 Future Enhancements

- Email and push notification integration.
- Cloud deployment and hosting.
- Advanced spending predictions.
- Subscription usage tracking.
- More detailed financial reports.

## 👩‍💻 Developed By

**SubTrack – Smart Subscription Management System**

Developed as a full-stack React lab project using React.js, Node.js, Express.js, and MongoDB.

## 📄 License

This project is developed for educational purposes.
