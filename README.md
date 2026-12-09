
# StaffSync – Staff Management System

**StaffSync** is a web-based Staff Management System developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js). It provides a centralized platform to simplify and manage essential organizational activities, including employee records, attendance, leave applications, training programs, and announcements.

The application supports three user roles – **HR, Manager, and Employee** – with role-based dashboards and access to functionalities according to their responsibilities.

---

## 📌 Project Overview

Managing employees, tracking attendance, handling leave applications, and communicating organizational updates through manual processes can be time-consuming and inefficient.

StaffSync aims to solve these challenges by providing a centralized digital platform where HR, managers, and employees can perform their respective activities efficiently.

## ✨ Key Features

### 1. Authentication & Authorization
- User registration and login.
- JWT-based authentication.
- Password encryption using bcryptjs.
- Role-based access control.
- Protected routes for authenticated users.

### 2. Employee Management
- Add new employee records.
- View all employee details.
- Update employee information.
- Delete employee records.
- Manage employee details such as name, email, department, position, salary, joining date, phone, and address.

### 3. Attendance Management
- Employee check-in and check-out.
- Record daily attendance.
- Prevent duplicate check-ins and check-outs.
- View and monitor attendance records.

### 4. Leave Management
- Employees can apply for leave.
- Employees can view their leave history.
- HR and managers can view leave applications.
- Approve or reject leave requests.
- Track leave application status.

### 5. Training Management
- Create and manage training programs.
- View training details.
- Allocate training programs to employees.
- Update and delete training records.

### 6. Announcement Management
- HR can publish organizational announcements.
- Employees can view announcements.
- Display announcement details and author information.
- Support targeted announcements for different audiences.

### 7. Role-Based Dashboards

StaffSync provides separate dashboards for different user roles.

| User Role | Responsibilities |
|---|---|
| HR | Manage employees, monitor attendance, manage leave applications, and publish announcements. |
| Manager | Manage leave applications and training allocation. |
| Employee | View personal information, mark attendance, apply for leave, access training information, and view announcements. |

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript |
| Styling | Tailwind CSS, Shadcn UI, Radix UI |
| Routing | React Router DOM |
| Build Tool | Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Encryption | bcryptjs |
| API Communication | Axios |
| Development Tools | VS Code, Postman, Git, GitHub |

---

## 📂 Project Structure

```text
StaffSync/
│
├── Client/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── api.js
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   ├── employee/
│   │   │   │   ├── Announcement.jsx
│   │   │   │   ├── Attendance.jsx
│   │   │   │   ├── LeaveApply.jsx
│   │   │   │   └── LeaveList.jsx
│   │   │   ├── hr/
│   │   │   │   ├── AnnouncementManager.jsx
│   │   │   │   ├── AttendanceSummary.jsx
│   │   │   │   ├── EmployeeCRUD.jsx
│   │   │   │   └── LeaveApplication.jsx
│   │   │   ├── manager/
│   │   │   │   ├── LeaveApplication.jsx
│   │   │   │   └── TrainingManagement.jsx
│   │   │   ├── ui/
│   │   │   └── Home.jsx
│   │   ├── lib/
│   │   ├── pages/
│   │   │   ├── EmployeeDashboard.jsx
│   │   │   ├── HrDashboard.jsx
│   │   │   └── ManagerDashboard.jsx
│   │   ├── routes/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── utils/
│   │   │   └── formatDate.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── Server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── announcementController.js
│   │   ├── attendanceController.js
│   │   ├── authController.js
│   │   ├── employeeController.js
│   │   ├── leaveController.js
│   │   └── trainingController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── announcement.js
│   │   ├── attendance.js
│   │   ├── employee.js
│   │   ├── leave.js
│   │   ├── training.js
│   │   └── user.js
│   ├── routes/
│   │   ├── announcementRoutes.js
│   │   ├── attendanceRoutes.js
│   │   ├── authRoutes.js
│   │   ├── employeeRoutes.js
│   │   ├── leaveRoutes.js
│   │   └── trainingRoutes.js
│   ├── index.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation and Setup

Follow these steps to run StaffSync on your local machine.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB (local installation or MongoDB Atlas account)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Anshika4000/StaffSync.git
```

Navigate to the project directory:

```bash
cd StaffSync
```

### 2. Backend Setup

Navigate to the Server directory:

```bash
cd Server
```

Install backend dependencies:

```bash
npm install
```

Create a `.env` file inside the Server directory:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal and navigate to the Client directory:

```bash
cd Client
```

Install frontend dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

### 4. Access the Application

Open the frontend URL displayed in your terminal (usually):

```text
http://localhost:5173
```

The backend server generally runs at:

```text
http://localhost:4000
```

---

## 🔄 Application Workflow

1. The user opens the StaffSync web application.
2. The user registers or logs in using their credentials.
3. The backend verifies the credentials and generates a JWT token.
4. The application identifies the user's role (HR, Manager, or Employee).
5. The user is redirected to the respective dashboard.
6. Users access the functionalities available to their roles.
7. The frontend communicates with the backend through REST APIs.
8. The backend processes requests and performs database operations using MongoDB.
9. Updated information is displayed on the respective dashboards.

---

## 🔐 Security Features

- JWT-based authentication.
- Password hashing using bcryptjs.
- Protected routes for authenticated users.
- Role-based authorization.
- Secure handling of environment variables.
- Backend validation and controlled database operations.

---

## 🎯 Project Objectives

- Centralize employee information and staff-related activities.
- Reduce manual HR management efforts.
- Simplify attendance and leave management.
- Improve communication between HR, managers, and employees.
- Provide role-based access to organizational resources.
- Improve overall staff management efficiency.

---

## 🚀 Future Enhancements

- Email notifications for leave approvals.
- Advanced attendance analytics and reporting.
- Employee performance management.
- Payroll management.
- Calendar integration for training and leave schedules.
- Export employee and attendance reports in PDF and Excel formats.

---

## Demo Video

  https://drive.google.com/file/d/1BU9a5a0zySyOt6KBUnsgYQb1xlo7Clb_/view?usp=sharing
## 👩‍💻 Contributors

Developed as a MERN Stack project to demonstrate full-stack web development, REST API integration, authentication, authorization, database management, and responsive user interface development.

---

## 📄 License

This project is developed for educational and learning purposes.
