# 🥣 Bakso Toko — POS System

![License](https://img.shields.io/github/license/Soedipo/bakso-toko?style=flat-square)
![Deploy](https://img.shields.io/badge/Deploy-Vercel-black?style=flat-square&logo=vercel)
![Frontend](https://img.shields.io/badge/Frontend-React-blue?style=flat-square&logo=react)
![Backend](https://img.shields.io/badge/Backend-Express.js-green?style=flat-square&logo=express)
![Database](https://img.shields.io/badge/Database-Supabase-3FCF8E?style=flat-square&logo=supabase)
![Auth](https://img.shields.io/badge/Auth-JWT-orange?style=flat-square)
![State](https://img.shields.io/badge/State-Zustand-ffb703?style=flat-square)

A full-stack Point of Sale (POS) web application designed for a local bakso (Indonesian meatball) and snack shop. This project modernizes traditional culinary businesses by bringing them into the digital age with a complete order management system, inventory/product tracking, and seamless checkout experience.

**Live Demo** → [https://pondok-jajanan-pos.vercel.app](https://pondok-jajanan-pos.vercel.app)

> - 💡 This project serves as a comprehensive portfolio demonstration of full-stack development capabilities, showcasing modern React architecture, RESTful API design, secure authentication, and efficient state management.
> - ⚠️ The project is still under development, especially the UI/UX part. I take a lot of time to design something (it’s honestly harder for me to design than to code 🥲), and yes... my wife has to approve it first 😗
> - 💬 If you have any suggestions or spot something that can be improved, feel free to contact me or open an issue!

---

## ✨ Features

### 🔐 Authentication & Authorization
- Secure JWT-based authentication system
- Protected routes and API endpoints
- Role-based access control (Admin/Cashier)

### 🍜 Product Management
- Dynamic product catalog
- Category-based product organization
- Product image management via Supabase Storage
- Price management and product variants

### 🛒 Order & Cart System
- Order placement and tracking
- Order history and status management

### 🎨 User Experience
- Fully responsive design (Mobile-first approach)
- Intuitive UI/UX for cashiers and admin
- Toast notifications for user feedback

### ☁️ Cloud Integration
- Supabase PostgreSQL database for data persistence
- Supabase Storage for product images
- Serverless deployment on Vercel

---

## 🚀 Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| **React 18** | UI library for building component-based interfaces |
| **Vite** | Fast build tool and dev server |
| **Zustand** | Lightweight state management (simpler than Redux) |
| **React Router** | Client-side routing and navigation |
| **Axios** | HTTP client for API requests |
| **Tailwind CSS** | Utility-first CSS framework for styling |

### Backend
| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime environment |
| **Express.js** | Web framework for RESTful API |
| **JWT** | Secure token-based authentication |
| **bcrypt** | Password hashing and security |
| **cors** | Cross-origin resource sharing |
| **dotenv** | Environment variable management |

### Database & Storage
| Technology | Purpose |
|------------|---------|
| **Supabase** | PostgreSQL database as a service |
| **Supabase Storage** | Cloud storage for product images |

### DevOps & Hosting
| Technology | Purpose |
|------------|---------|
| **Vercel** | Serverless hosting for frontend and backend |
| **Git** | Version control |
| **GitHub** | Code repository and collaboration |

---

## 🏗 Architecture

This application follows a clean **client-server architecture** with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────┐
│                    Client (Browser)                     │
│  ┌───────────────────────────────────────────────────┐  │
│  │         React + Vite Frontend App                 │  │
│  │  • Components (UI)                                │  │
│  │  • Zustand Stores (State)                         │  │
│  │  • React Router (Navigation)                      │  │
│  │  • Axios (HTTP Client)                            │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                           │
                           │ HTTPS/REST API
                           ▼
┌─────────────────────────────────────────────────────────┐
│              Express.js Backend API (Vercel)            │
│  ┌───────────────────────────────────────────────────┐  │
│  │  • Routes (API Endpoints)                         │  │
│  │  • Controllers (Business Logic)                   │  │
│  │  • Middleware (Auth, Validation)                  │  │
│  │  • Services (Data Layer)                          │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                           │
                           │ PostgreSQL Protocol
                           ▼
┌─────────────────────────────────────────────────────────┐
│                   Supabase Cloud                        │
│  ┌───────────────────┐  ┌───────────────────────────┐   │
│  │   PostgreSQL DB   │  │    Storage Buckets        │   │
│  │  • Users          │  │  • Product Images         │   │
│  │  • Products       │  │                           │   │
│  │  • Orders         │  │                           │   │
│  │  • Categories     │  │                           │   │
│  └───────────────────┘  └───────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

## 🖼 Screenshots

### 🏠 Homepage / Dashboard

| Desktop | Mobile |
|------------|------------|
| ![20251010090634_rec_](https://github.com/user-attachments/assets/a37d382f-4c1a-44a4-bda1-41d0a4afb6ed) | ![20251010090526_rec_](https://github.com/user-attachments/assets/d624d24c-7f6e-425f-b7ff-0c2c7eb4451d) |

### 🍜 Product Catalog
| Desktop | Mobile |
|------------|------------|
| ![20251010090822_rec_](https://github.com/user-attachments/assets/c6bf6fef-69b0-4289-aae6-922591f5e685) | ![20251010090939_rec_](https://github.com/user-attachments/assets/e9fb0608-25b5-40d4-b303-b9a2d3610689) |

### 🛒 Shopping Cart & Checkout Page
| Desktop | Mobile |
|------------|------------|
| ![20251010092541_rec_](https://github.com/user-attachments/assets/c1acfee1-3018-4d86-85de-dd093d10be8c) | ![20251010093059_rec_](https://github.com/user-attachments/assets/f5d9d954-5d5f-46ed-9dd5-c5bd81eb0685) |

### 📃 Order List for Cashier Page
| Desktop | Mobile |
|------------|------------|
| ![20251010093257_rec_](https://github.com/user-attachments/assets/53ce5ec7-6a77-405e-999f-201501aefc33) | ![20251010093210_rec_](https://github.com/user-attachments/assets/684af4ba-d9cf-457b-8ed7-3374614cf06b) |

---

## Setup (localhost)
Both Backend and Fronted should run

### Backend Setup (localhost)
```bash
cd backend

# Copy environment variables template
cp .env.example .env

# Install dependencies
npm install

# Start development server
npm run dev
```

The backend server will start on `http://localhost:5000` (or your configured port).

### Frontend Setup (localhost)
Open a new terminal window:

```bash
cd frontend

# Copy environment variables template
cp .env.example .env

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will start on `http://localhost:5173`.

#### 4️⃣ Configure Supabase

1. Create a new project on [Supabase](https://supabase.com/)
2. Get your project URL and anon key from Project Settings → API
3. Create the required database tables (see [Database Schema](https://github.com/Soedipo/bakso-toko/blob/main/backend/bakso.sql)
4. Create a storage bucket for product images and the policies\
   <img width="569" height="289" alt="image" src="https://github.com/user-attachments/assets/5897424a-c362-454c-b9b1-8e11fe42853e" />
   <img width="831" height="270" alt="image" src="https://github.com/user-attachments/assets/03d931c2-ad66-43f5-828b-94735db39780" />
6. Update your `.env` files with Supabase credentials

### Default Admin Credentials

For initial setup, use these credentials (change immediately in production):

```
Username: admin
Password: Admin123
```

---

## 📄 License

This project is open-sourced under the MIT License.
Feel free to use and modify with proper credit.

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 Soediponegoro

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🧑‍💻 Author

**Soediponegoro**

Dynamics 365 CE Technical Consultant delivering end-to-end solutions for international clients—including Power Platform components (Power Automate and others), plugins, web resources (Custom pages, Scripts), SSIS, SSRS, and and integrations with external applications. Also an active Full-Stack Software Developer with 2+ years of experience across Laravel, Vue.js, and the PERN stack. Strong communicator committed to continuous learning and adaptable to new technologies.

### Connect with Me

- 🌐 **GitHub**: [@Soedipo](https://github.com/Soedipo)
- 📧 **Email**: [dipo.lendou@gmail.com](mailto:dipo.lendou@gmail.com)
- 💼 **LinkedIn**: [Soediponegoro .](https://www.linkedin.com/in/soedipo/)

---

<div align="center">
[⬆ Back to Top](#-bakso-toko--pos-system)
</div>
