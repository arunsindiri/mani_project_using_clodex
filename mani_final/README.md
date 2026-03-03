# 🏗️ DPR Management System

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

A **Daily Progress Report (DPR)** Management System designed for construction projects. This platform digitizes manual site reporting, allowing site supervisors to submit daily progress and project managers to monitor real-time data through a web dashboard.

The system replaces manual paper-based reporting with a structured digital platform that tracks work progress, manpower, materials, and site constraints.

---

## 🚀 Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Free Tier)
- **Authentication:** JWT (JSON Web Token), bcrypt
- **Hosting:** Vercel (Frontend), Render (Backend)

---

## 📂 Project Structure

```text
project-root/
├── frontend/             # Client-side files
│   ├── css/              # Stylesheets
│   ├── js/               # Frontend logic & API calls
│   └── index.html        # Main Entry Point
└── backend/              # Server-side API
    ├── controllers/      # Request handlers
    ├── models/           # Mongoose schemas
    ├── routes/           # API Endpoints
    └── server.js         # Entry point
```

---

## ▶️ Run With Docker Compose

1. Create backend env file:
```bash
cp backend/.env.example backend/.env
```

2. Update `backend/.env` with your MongoDB Atlas URI and JWT secret:
```env
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/dpr
JWT_SECRET=your_strong_secret
JWT_EXPIRES_IN=1d
CORS_ORIGIN=http://localhost:8080
PORT=5000
```

3. Build and run:
```bash
docker compose up --build
```

4. Open:
- Frontend: `http://localhost:8080`
- Backend Health: `http://localhost:5000/health`
