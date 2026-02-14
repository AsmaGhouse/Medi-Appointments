# 🏥 MediCare - Doctor Appointment System

MediCare is a comprehensive, full-stack web application designed to streamline the healthcare experience for Patients, Doctors, and Administrators. It facilitates appointment booking, doctor management, and health record tracking with a modern, responsive user interface.

## 🚀 Features

### 👨‍⚕️ For Doctors
- **Dedicated Dashboard**: View appointment statistics and upcoming schedules.
- **Appointment Management**: Approve or reject patient appointments.
- **Profile Management**: Update specialization, fees, experience, and availability.

### 👤 For Patients
- **Find Doctors**: Browse a list of top-rated doctors with filtering by specialization.
- **Easy Booking**: Book appointments instantly with preferred doctors.
- **Appointment History**: Track status of past and upcoming appointments.
- **Profile Management**: Manage personal details and security.

### 🛡️ For Administrators
- **System Overview**: Track total users, doctors, and appointments via a stats dashboard.
- **User Management**: View and manage all registered users and doctors.
- **Doctor Verification**: Approve newly registered doctors.
- **Appointment Oversight**: Monitor all appointment activities in the system.

## 🛠️ Tech Stack

### Frontend
- **React.js**: Component-based UI library.
- **Tailwind CSS**: Utility-first CSS framework for styling.
- **Lucide React**: Modern icons.
- **Axios**: HTTP client for API requests.
- **React Router**: Client-side routing.
- **React Hot Toast**: Beautiful notifications.

### Backend
- **Node.js**: Runtime environment.
- **Express.js**: Web framework for Node.js.
- **MongoDB**: NoSQL database for data storage.
- **Mongoose**: ODM for MongoDB.
- **JWT (JSON Web Tokens)**: Secure authentication.
- **Bcrypt.js**: Password hashing.

## ⚙️ Installation & Setup

Follow these steps to set up the project locally.

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (Local or Atlas URL)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd Node-project
```

### 2. Backend Setup
Navigate to the server directory and install dependencies:
```bash
cd server
npm install
```

Create a `.env` file in the `server` directory and add the following variables:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
```

Start the backend server:
```bash
npm run dev
```
The server will run on `http://localhost:5000`.

### 3. Frontend Setup
Open a new terminal, navigate to the client directory, and install dependencies:
```bash
cd client
npm install
```

Start the frontend development server:
```bash
npm run dev
```
The application will run on `http://localhost:5173`.

## 📡 API Endpoints

### Auth
- `POST /api/users/auth` - Login user
- `POST /api/users` - Register user
- `POST /api/users/logout` - Logout user

### Admin
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/users` - Get all users
- `GET /api/admin/doctors` - Get all doctors
- `GET /api/admin/appointments` - Get all appointments

### Doctor
- `GET /api/doctor/stats` - Get doctor specific stats
- `GET /api/doctor/appointments` - Get doctor's appointments
- `PUT /api/doctor/appointments/:id` - Update appointment status
- `GET /api/doctor/profile` - Get doctor profile
- `PUT /api/doctor/profile` - Update doctor profile

### Patient
- `GET /api/patient/doctors` - Get list of available doctors
- `POST /api/patient/appointments` - Book an appointment
- `GET /api/patient/appointments` - Get patient's appointments
- `GET /api/patient/profile` - Get patient profile

## 📸 visual Highlights
- **Dynamic Home Banner**: The home page features an automatic image gallery showcasing hospital facilities.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop screens.
- **Secure Authentication**: Role-based access control (RBAC) ensures data privacy.

---
© 2026 MediCare. All rights reserved.
