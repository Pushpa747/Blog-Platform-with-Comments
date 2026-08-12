# BlogSphere - Full-Stack Blog Platform with Comments

A modern, responsive full-stack blogging platform built with **React**, **Vite**, **Django REST Framework**, **JWT Authentication**, and **SQLite**.

---

## 🌟 Features

- **JWT Authentication**: Secure Register, Login, Refresh Token, and Logout functionality.
- **Role-Based Authorization**:
  - **Normal Users**: Create, edit, and delete their own blog posts; comment on posts; manage personal profile and dashboard.
  - **Admins**: Access Admin Control Center to manage users, moderate posts, delete inappropriate comments, and monitor system analytics.
- **Blog Post Management**: Rich article creation with categories, draft vs. published state, featured image support, search by keywords, category filters, and popularity sorting.
- **Interactive Commenting**: Real-time comment addition and deletion permissions (comment author, post author, or admin).
- **Search & Filtering**: Instant title/content/category search and category/sorting filters.
- **User Dashboard**: Overview metrics (Total Posts, Published, Drafts, Total Comments, Recent Activity).
- **Admin Control Center**: Platform statistics and tabbed management tables for Users, Posts, and Comments.
- **Responsive Premium UI**: Built using a modern glassmorphism aesthetic with HSL color system, micro-animations, and full mobile support.

---

## 🚀 Tech Stack

- **Frontend**: React, Vite, JavaScript, React Router DOM, Axios, Lucide React Icons, Vanilla CSS Design System.
- **Backend**: Python, Django, Django REST Framework, Simple JWT (`djangorestframework-simplejwt`), Django CORS Headers (`django-cors-headers`).
- **Database**: SQLite (managed via Django ORM).

---

## 📁 Project Structure

```
blog-platform/
│
├── frontend/                  # React Vite Frontend Application
│   ├── src/
│   │   ├── components/        # Navbar, Footer, PostCard, CommentSection, LoadingSpinner, ProtectedRoute, AdminRoute
│   │   ├── pages/             # Home, AllPosts, PostDetail, Login, Register, UserDashboard, MyPosts, CreateEditPost, Profile, AdminDashboard
│   │   ├── services/          # api.js, authService.js, postService.js, commentService.js
│   │   ├── context/           # AuthContext.jsx
│   │   ├── styles/            # index.css (Design system & glassmorphism theme)
│   │   ├── App.jsx            # Router configuration
│   │   └── main.jsx           # Entrypoint
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
│
├── backend/                   # Django REST Framework Backend API
│   ├── manage.py
│   ├── db.sqlite3              # SQLite Database
│   ├── requirements.txt
│   ├── .env.example
│   ├── blog_project/          # Settings, Root URLs, WSGI
│   ├── accounts/              # Auth, Profile, Admin User APIs
│   └── posts/                 # BlogPost & Comment models, views, serializers, seed_db command
│
├── .gitignore
└── README.md
```

---

## 🔑 Local Demo Credentials

For quick evaluation and viva testing, the database comes pre-seeded with the following credentials:

| Role | Username | Password | Email |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin` | `Admin@123` | `admin@blogsphere.com` |
| **User 1** | `user1` | `User@123` | `user1@blogsphere.com` |
| **User 2** | `user2` | `User@123` | `user2@blogsphere.com` |

---

## 🛠️ Installation & Setup Instructions

### Prerequisites
- Python 3.10+
- Node.js 18+

### 1. Backend Setup

Open a terminal in the `backend/` directory:

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py makemigrations accounts posts
python manage.py migrate

# Seed database with sample users, posts, and comments
python manage.py seed_db

# Start Django Development Server
python manage.py runserver
```
> The Django backend will start at: `http://127.0.0.1:8000/`

---

### 2. Frontend Setup

Open a separate terminal in the `frontend/` directory:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start Vite Development Server
npm run dev
```
> The React frontend will start at: `http://localhost:5173/`

---

## 📡 REST API Overview

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register/` | Register new user account | No |
| `POST` | `/api/auth/login/` | User login & retrieve JWT tokens | No |
| `POST` | `/api/auth/refresh/` | Refresh expired access token | No |
| `GET` | `/api/posts/` | List published posts (supports `search`, `category`, `sort`) | No |
| `POST` | `/api/posts/` | Create a new blog post | Yes |
| `GET` | `/api/posts/<id>/` | View blog post detail & increment views | No |
| `PUT` | `/api/posts/<id>/` | Edit post (author or admin) | Yes |
| `DELETE` | `/api/posts/<id>/` | Delete post (author or admin) | Yes |
| `GET` | `/api/posts/<id>/comments/` | List comments for post | No |
| `POST` | `/api/posts/<id>/comments/` | Add comment to post | Yes |
| `DELETE` | `/api/comments/<id>/` | Delete comment (author/post author/admin) | Yes |
| `GET` | `/api/profile/` | Fetch current user profile | Yes |
| `PUT` | `/api/profile/` | Update user profile details | Yes |
| `GET` | `/api/admin/users/` | Admin list all registered users | Admin |
| `GET` | `/api/admin/stats/` | Admin dashboard analytics statistics | Admin |
| `DELETE` | `/api/admin/posts/<id>/` | Admin delete any post | Admin |
| `DELETE` | `/api/admin/comments/<id>/` | Admin delete any comment | Admin |
