# 🏦 HBL (Habib Bank Limited) Website Clone

A full-stack clone of the HBL (Habib Bank Limited) website, featuring a modern banking landing page and a complete job portal system with admin dashboard.

---
<img width="1223" height="644" alt="1" src="https://github.com/user-attachments/assets/e0d3c601-571b-42ee-a9da-b47b7ca04fc3" />
<img width="978" height="587" alt="2" src="https://github.com/user-attachments/assets/cad19368-0b98-4898-86fa-c48dd8a160c1" />
<img width="852" height="628" alt="3" src="https://github.com/user-attachments/assets/a7379dbe-c353-4407-8b9c-10a80da2fb8e" />
<img width="1074" height="646" alt="4" src="https://github.com/user-attachments/assets/a110a455-ecea-40e8-bea1-f3a0b7bafee1" />
<img width="1018" height="652" alt="5" src="https://github.com/user-attachments/assets/5452825c-4277-49bb-b6c6-cbf437f92374" />
<img width="1177" height="650" alt="6" src="https://github.com/user-attachments/assets/9fda86c3-b3ec-445d-9174-7f6e50d27e13" />
<img width="1041" height="595" alt="7" src="https://github.com/user-attachments/assets/febbd6b7-21f9-47a1-a422-e5d5b8c8b8b6" />
<img width="1015" height="352" alt="8" src="https://github.com/user-attachments/assets/e1781074-5cd5-4f8d-b770-9a530385c8d3" />
<img width="581" height="552" alt="9" src="https://github.com/user-attachments/assets/20904bbc-8d52-4f65-ba3e-8419993f0fc6" />
<img width="551" height="549" alt="10" src="https://github.com/user-attachments/assets/9b4ca3ee-2dc2-44fb-9f6d-de6117028f7c" />
<img width="557" height="656" alt="11" src="https://github.com/user-attachments/assets/ddcfa6f8-0ec1-4d53-b45a-09d869ed7b6c" />
<img width="555" height="651" alt="12" src="https://github.com/user-attachments/assets/1a6ef10b-5757-49a5-b13a-479a97fb9634" />









## 🚀 Live Preview

> Frontend: `http://localhost:5173`
> Backend API: `http://localhost:5000`

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React 18 + TypeScript | UI Framework |
| Vite | Build Tool & Dev Server |
| Tailwind CSS | Styling |
| shadcn/ui | UI Component Library |
| Lucide React | Icons |
| React Router DOM | Client-side Routing |

### Backend
| Technology | Purpose |
|---|---|
| Node.js | Runtime Environment |
| Express.js | Web Framework |
| MongoDB | Database |
| Mongoose | MongoDB ODM |
| JSON Web Token (JWT) | Authentication |
| bcryptjs | Password Hashing |
| dotenv | Environment Variables |
| CORS | Cross-Origin Resource Sharing |

---

## ✨ Features

### 🌐 Landing Page
- Responsive navbar with smooth scroll navigation
- Hero section with animated call-to-action
- Quick Actions section
- Digital Banking showcase
- Cards showcase
- Financial Calculator (with loan & savings calculator)
- Services section
- Stats section
- Footer with newsletter subscription
- Language selector (English, Urdu, Arabic, Portuguese)UI
- Auto-hide header on scroll

### 💼 Job Portal
- Browse all active job listings
- Filter jobs by department and location
- Search jobs by keyword
- Detailed job description page
- Salary range display
- Application deadline tracking
- One-click job application with cover letter
- Notice period & expected salary fields

### 👤 User Features
- Register & Login with JWT authentication
- View personal application history
- Track application status (Pending / Reviewed / Shortlisted / Rejected)
- Withdraw pending applications
- Protected routes (login required to apply)

### 🔐 Admin Dashboard
- Secure admin-only access
- Dashboard with live stats:
  - Total jobs
  - Active / Closed jobs
  - Total applications
  - Applications by status
- Post new job listings
- Edit & delete existing jobs
- View all applications
- Update application status with notes
- Admin does NOT see "My Applications" or "Apply" button

---

## 📁 Project Structure

```
HBL/
├── app/                          # Frontend (React + TypeScript)
│   ├── src/
│   │   ├── components/
│   │   │   └── ui/               # shadcn/ui components
│   │   ├── contexts/
│   │   │   └── AuthContext.tsx   # Global auth state
│   │   ├── hooks/                # Custom hooks
│   │   ├── lib/                  # Utility functions
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   │   ├── AdminDashboard.tsx
│   │   │   │   ├── AdminJobs.tsx
│   │   │   │   ├── AdminApplications.tsx
│   │   │   │   └── PostJob.tsx
│   │   │   ├── Jobs.tsx
│   │   │   ├── JobDetails.tsx
│   │   │   ├── ApplyJob.tsx
│   │   │   ├── MyApplications.tsx
│   │   │   ├── Login.tsx
│   │   │   └── Register.tsx
│   │   ├── sections/             # Landing page sections
│   │   │   ├── Header.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── QuickActions.tsx
│   │   │   ├── DigitalBanking.tsx
│   │   │   ├── CardsShowcase.tsx
│   │   │   ├── Calculator.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Stats.tsx
│   │   │   └── Footer.tsx
│   │   ├── services/
│   │   │   └── api.ts            # All API calls
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── tailwind.config.js
│   └── vite.config.ts
│
└── hbl-backend/                  # Backend (Node.js + Express)
    ├── models/
    │   ├── User.js
    │   ├── Job.js
    │   └── Application.js
    ├── routes/
    │   ├── auth.js
    │   ├── jobs.js
    │   └── applications.js
    ├── middleware/
    │   └── auth.js               # JWT verification & admin guard
    ├── .env                      # Environment variables (not committed)
    └── index.js                  # Express server entry point
```

---

## 📡 API Endpoints

### Auth
```
POST   /api/auth/register         # Register new user
POST   /api/auth/login            # Login & get token
GET    /api/auth/me               # Get current user (auth required)
```

### Jobs
```
GET    /api/jobs                  # Get all jobs (public)
GET    /api/jobs/:id              # Get single job (public)
GET    /api/jobs/departments      # Get all departments (public)
GET    /api/jobs/stats            # Get job stats (admin only)
POST   /api/jobs                  # Create new job (admin only)
PUT    /api/jobs/:id              # Update job (admin only)
DELETE /api/jobs/:id              # Delete job (admin only)
```

### Applications
```
POST   /api/applications                      # Apply for a job (auth required)
GET    /api/applications/my-applications      # Get my applications (auth required)
GET    /api/applications                      # Get all applications (admin only)
PUT    /api/applications/:id/status           # Update status (admin only)
DELETE /api/applications/:id                  # Withdraw application (auth required)
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- npm

### 1. Clone the Repository
```bash
git clone https://github.com/tayyab38201/HBL-Website.git
cd hbl-website-clone
```

### 2. Setup Backend
```bash
cd hbl-backend
npm install
```

Create `.env` file:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=12345
NODE_ENV=development
ADMIN_SEED_EMAIL=admin@hbl.com
ADMIN_SEED_PASSWORD=123456
```

Start backend:
```bash
npm run dev
```

### 3. Setup Frontend
```bash
cd app
npm install
npm run dev
```

### 4. Create Admin User
First register a normal user, then run:
```bash
cd hbl-backend
node promote-admin.js admin@hbl.com
```

---

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port (default: 5000) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for JWT signing |

---

## 🙋‍♂️ Author

Built with ❤️ as a full-stack practice project.

---

## 📄 License

This project is for educational purposes only. HBL name and branding belong to Habib Bank Limited.
