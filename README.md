# Big Ant Backend API
A full RESTful API for Portfolio + Blog application, built with **Node.js + Express + MongoDB + JWT Auth**.

Backend for the Big Ant Full-Stack Capstone Project.

---

## 🚀 Features
### ✅ User Authentication (JWT)
- Register
- Login
- Protected routes using middleware

### ✅ Blog System
- Create / Read / Update / Delete blog posts
- Comments on blog posts

### ✅ Portfolio Projects
- CRUD operations for project items

### ✅ Contact Form API
- Public POST endpoint for messages

### ✅ Security & Middlewares
- bcrypt password hashing
- helmet security headers
- CORS enabled
- Global error handler

### ✅ Deployment
Designed for deployment on **Render**.

---

## 📁 Project Structure

big-ant-backend/
│
├── controllers/
├── routes/
├── models/
├── middleware/
├── config/
│
├── server.js
├── package.json
└── .gitignore

yaml

---

## 🛠️ Installation (Local Setup)

### 1. Install Dependencies
npm install

bash

### 2. Create `.env` File
Create a `.env` in the project root:

MONGO_URI=your-mongodb-atlas-uri
JWT_SECRET=your-secret-key
PORT=5000

shell

### 3. Run Development Server
npm run dev

arduino

Server runs at:
http://localhost:5000

yaml

---

## 🌐 API Base URL (after deployment)
Example (Render):
https://big-ant-backend.onrender.com/api

yaml

---

## 📌 API Endpoints Overview

### 🔐 Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users/register` | Create account |
| POST | `/api/users/login` | Login & get token |

---

### 📝 Blog Posts
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/blog` | Get all blogs |
| GET | `/api/blog/:id` | Get blog detail |
| POST | `/api/blog` | Create blog |
| PUT | `/api/blog/:id` | Update blog |
| DELETE | `/api/blog/:id` | Delete blog |

---

### 💬 Comments
| Method | Endpoint |
|--------|----------|
| GET | `/api/blog/:postId/comments` |
| POST | `/api/blog/:postId/comments` |

---

### 🗂 Projects
| Method | Endpoint |
|--------|----------|
| GET | `/api/projects` |
| GET | `/api/projects/:id` |
| POST | `/api/projects` |
| PUT | `/api/projects/:id` |
| DELETE | `/api/projects/:id` |

---

### 📩 Contact
| Method | Endpoint |
|--------|----------|
| POST | `/api/contact` |

---

## 🚀 Deploying on Render

### 1. Push backend folder to GitHub  
*(Do NOT include `node_modules` or `.env`)*

### 2. Create new **Web Service** on Render

### 3. Add Environment Variables:
MONGO_URI=xxxxx
JWT_SECRET=xxxxx

shell

### 4. Start Command
npm start

yaml

That's it — your backend is live.

---

## ✔️ Status
Backend for Big Ant Full-Stack Portfolio + Blog System.