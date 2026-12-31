# 🐾 PawHaven

A full-stack pet boarding management system built with the MERN stack. Pet owners can book suites for their pets and follow their care, while staff, veterinarians and admins manage daily operations.

**Live demo:** https://pawhaven-sigma.vercel.app

## Features

**Pet Owner**
- Register and log in with email or Google
- Add and manage pet profiles with photos
- Browse suites, make bookings and cancel them
- Pay online with Razorpay
- View care logs and health records

**Staff**
- Manage booking status (confirm, check in, complete)
- Record daily care: feeding, walking, grooming, medication and mood

**Veterinarian**
- Add and update health records, medicines and vaccinations

**Admin**
- Dashboard with statistics
- Manage users, roles, suites and bookings

## Security
- JWT access and refresh tokens stored in cookies
- CSRF protection
- Role-based access control
- Password hashing with bcrypt
- Input validation and secure HTTP headers (Helmet)

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Redux Toolkit, React Router, Axios, Bootstrap, Vite |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Services | Cloudinary, Razorpay, Nodemailer, Google OAuth |
| Testing | Jest, Supertest |
| Deployment | Vercel, Render, MongoDB Atlas |


### Prerequisites
- Node.js (latest LTS)
- MongoDB (local or Atlas)
- Cloudinary, Razorpay, Google OAuth and SMTP credentials


## API Overview

| Base route | Purpose |
|---|---|
| `/api/auth` | Register, login, Google sign-in, password reset, profile |
| `/api/users` | User profile and image |
| `/api/pets` | Pet management |
| `/api/suites` | Suite management |
| `/api/bookings` | Bookings |
| `/api/payments` | Razorpay orders and verification |
| `/api/care-logs` | Daily care records |
| `/api/health-logs` | Health records |
| `/api/admin` | Statistics and user management |
| `/api/health` | Server health check |


## Future Improvements
- Chat between pet owners and staff
- Reviews and ratings
