"# IET_Hostel_ERP_PORTAL"

# 🏨 IET Lucknow — Multi-Hostel ERP & Complaint Portal

A full-stack **MERN (MongoDB, Express.js, React.js, Node.js)** Hostel Management & Help Desk system designed to digitize daily operations across campus hostels (such as Gargi and Apala). Built with **Role-Based Access Control (RBAC)** for Students, Wardens/Matrons, and Super Admins (Chief Warden).

> **Status:** v1.0 (Beta Live) — Core workflows deployed; advanced analytics and cloud receipt storage (Cloudinary) planned for v1.1.

---

## 💡 Idea & Problem Statement

Traditional hostel operations rely on paper registers for attendance, manual fee receipt verification, printed mess menus, and unorganized complaint tracking. This project centralizes everything into one role-scoped web portal where students, hostel wardens, and institute-level administrators work in sync.

---

## ✨ Key Features

### 👨‍🎓 Student Portal

- **Dashboard Overview:** Quick view of profile details, hostel assignment, attendance summary, and recent activity.
- **Help Desk & Complaints:** Raise categorized complaints (Electrical, Plumbing, Carpentry, Cleaning, Wi-Fi, Mess, etc.) with priority levels, room numbers, descriptions, and ticket tracking.
- **Fee Management:** Submit semester fee details along with payment receipt uploads (`Multer` + `FormData`) and track verification status (`pending` → `submitted` → `verified`/`rejected`).
- **Mess Menu & Meal Rating:** View weekly mess menu and submit daily meal feedback with ratings and comments.
- **Attendance & Leaves:** View personal attendance calendar and submit leave/gate pass requests.

### 🧑‍🏫 Warden / Matron & Chief Warden (Super Admin)

- **Role-Based Scoping (`CheckHostelScope`):** Wardens only see and manage records for their assigned hostel, while Super Admins have institute-wide visibility.
- **Complaint Resolution:** Filter hostel complaints, assign maintenance staff, update status, and add resolution notes with timestamps.
- **Fee Verification:** Review submitted student receipts and approve or reject payments with remarks.
- **Notices & Operations:** Publish notices, manage daily attendance, and oversee hostel records.

### 🎨 UI/UX

- Responsive **Tailwind CSS** dark-mode interface with **dark/light theme toggle** and clean role-specific sidebars.

---

## 🛠️ Tech Stack

- **Frontend:** React.js (Vite), Tailwind CSS, Axios, React Router, Context API
- **Backend:** Node.js, Express.js, JWT Authentication, Role-Based Middleware
- **Database:** MongoDB & Mongoose ODM
- **File Handling:** Multer (`multipart/form-data` for fee receipts)
- **Deployment:** Vercel (Frontend & Serverless API) + MongoDB Atlas

---

## 📂 Folder Structure

```text
Hostel-erp/
├── backend/
│   ├── config/             # MongoDB connection
│   ├── controllers/        # auth, complaint, fee, mess, attendance controllers
│   ├── middlewares/        # verifyToken, authorizeRoles, CheckHostelScope, upload
│   ├── models/             # User, Hostel, Complaint, FeeRecord, MessFeedback
│   ├── routes/             # authRoutes, complaintRoutes, feeRoutes, messRoutes
│   ├── uploads/receipts/   # Local storage for receipt uploads (v1.0)
│   ├── server.js           # Express app entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/            # axiosClient, authApi, feeApi, complaintApi, attendanceApi
│   │   ├── context/        # AuthContext (JWT session management)
│   │   ├── pages/          # Login, StudentDashboard, MyFees, MyComplaints, WardenDashboard
│   │   └── App.jsx
│   └── package.json
└── README.md
```
