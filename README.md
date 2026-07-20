# Prescripto

Full Stack Doctor Appointment Booking Platform built with MERN Stack.

---

## Features

### Core Platform Features

* Doctor appointment booking system
* Browse doctors by specialty
* Real-time appointment scheduling
* Secure authentication system
* Role-based access for patients, doctors, and admin
* Responsive UI with Tailwind CSS
* Online payment integration
* Real-time SMS notifications
* Patient review & rating system for doctors

### Patient Features

* Book doctor appointments
* Browse doctors by specialty
* User authentication
* Online appointment management
* Profile management
* Appointment history
* Pay appointment fees online 
* Receive appointment confirmation & reminder SMS 
* Leave ratings and reviews for doctors

### Doctor Features

* Doctor dashboard
* Manage appointments
* Track earnings
* Update profile information
* Appointment scheduling
* Get notified on new bookings and cancellations
* View patient ratings and reviews

### Admin Features

* Admin dashboard
* Manage doctors
* Manage appointments
* Platform analytics
* Control doctor availability
* Monitor payment transactions

---

# Tech Stack

## Frontend

* React.js
* Tailwind CSS
* React Router
* Axios

## Backend

* Node.js
* Express.js

## Database

* MongoDB
* Mongoose

## Authentication

* JWT Authentication

## Payment

* Stripe

## Notifications

* Twilio SMS

---

# Project Architecture

## Frontend

### `src/main.jsx`

Frontend entry point.

Responsible for:

* Bootstrapping React
* Injecting App into DOM
* Configuring router

---

### `src/App.jsx`

Main frontend route manager.

Responsible for:

* Page routing
* Navigation flow
* Protected routes

---

### `pages/`

Contains all UI pages of the application.

Examples:

* Home Page
* Appointment Booking
* Login/Register
* My Appointments
* Doctor Dashboard
* Admin Dashboard

---

### `components/`

Reusable UI components.

Examples:

* Navbar
* Footer
* Doctor Cards
* Appointment Cards
* Sidebar

---

### `context/`

Global state management for:

* User authentication
* Appointment data
* Application state

---

# Backend

### `server.js`

Main backend entry point.

Responsible for:

* Starting Express server
* Configuring middlewares
* Connecting database
* Registering API routes

---

### `config/`

Contains configuration files.

Examples:

* MongoDB connection
* Cloudinary setup
* JWT configuration
* Stripe configuration

---

### `routes/`

Defines all backend API endpoints.

Examples:

* User routes
* Doctor routes
* Admin routes
* Appointment routes
* Payment routes

---

### `controllers/`

Contains core backend business logic.

Responsible for:

* Handling requests
* Managing appointments
* User authentication
* Doctor management
* Processing payments
* Sending notifications

---

### `middleware/`

Custom middleware functions.

Examples:

* JWT authentication
* Admin authorization
* Doctor authorization

---

### `models/`

MongoDB database schemas.

Examples:

* User Model
* Doctor Model
* Appointment Model

---

# Environment Variables

Create a `.env` file inside backend folder:

```env
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number
```

---

# Installation & Setup

## Clone Repository

```bash
git clone https://github.com/ckcodes45/Prescripto.git
```

---

### Move into Project Folder

```bash
cd Prescripto
```

---

## Install Dependencies

### Install Frontend Dependencies

```bash
cd frontend
npm install
```

### Install Backend Dependencies

```bash
cd ../backend
npm install
```

### Install Management Panel Dependencies

```bash
cd ../management
npm install
```

---

## Run Project with Docker (Recommended)

```bash
# Make sure Docker Desktop is running, then execute:
docker-compose up -d
```

---

## Run Project Locally (Without Docker)

### Start Backend Server

Open terminal inside backend folder:

```bash
cd backend
npm run server
```

Backend runs on:

```txt
http://localhost:4000
```

---

### Start User Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

---

### Start Management Panel

Open another terminal:

```bash
cd management
npm run dev
```

Management Panel runs on:

```txt
http://localhost:5174
```

---

## Local URLs

| Service | URL |
|----------|------|
| Backend API | http://localhost:4000 |
| User Frontend | http://localhost:5173 |
| Management Panel | http://localhost:5174 |

---

# Future Improvements

* Video Consultation
* AI Health Assistant
* Prescription Management
* Medical Records Storage
* Multi-language Support

---

# Author

Made with ❤️ by Chahat Khandelwal