

## 📌 Food Delivery Web Application

A full-stack **MERN** based online food ordering platform that allows users to browse food items, add to cart, place orders, and admins to manage menu & all user orders.

---

### 🚀 Live Deployment Links

| Service                | URL                                                                              |
| ---------------------- | -------------------------------------------------------------------------------- |
| 🍔 Frontend (User App) | [https://food-del-app-9cxv.vercel.app/](https://food-del-app-9cxv.vercel.app/)   |
| 🔐 Admin Panel         | [https://food-del-app-xi.vercel.app/](https://food-del-app-xi.vercel.app/)       |
| 🗄️ Backend API        | [https://food-del-app-8knv.onrender.com](https://food-del-app-8knv.onrender.com) |

---

## 📂 Folder Structure

```
Food-Delivery-App/
│
├── backend/            # Node.js + Express + MongoDB API
│   ├── config/         # Database connection config
│   ├── controllers/    # All business logic: orders, food, users, admin
│   ├── middleware/     # JWT authentication middleware
│   ├── models/         # MongoDB Mongoose schemas
│   ├── routes/         # Express API routing
│   ├── uploads/        # Food images (served as /images)
│   ├── server.js       # Main backend server
│   └── package.json
│
├── frontend/           # User Side React App
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/    # StoreContext (Cart + Token auth)
│   │   ├── pages/      # Home, Cart, My Orders, Login
│   │   └── assets/
│   └── package.json
│
└── admin/              # Admin Dashboard React App
    ├── public/
    ├── src/
    │   ├── components/ # Sidebar, Navbar
    │   ├── pages/      # Add, List, Orders
    │   └── assets/
    └── package.json
```

---

## 🛠️ Tech Stack

### Frontend & Admin Panel

* **React.js**
* **React Router**
* **Axios**
* **Context API**
* **CSS3 / Flexbox / Grid**
* **React Toastify**
* Deployment → **Vercel**

### Backend

* **Node.js / Express.js**
* **Mongoose**
* **JWT Authentication**
* **Bcrypt (password hashing)**
* **Multer for image upload**
* Deployment → **Render**
* Database → **MongoDB Atlas**

---

## 🔑 Environment Variables (Backend)

Create `.env` in backend:

```
MONGO_URI = mongodb+srv://....
JWT_SECRET = your_secret_key
CLOUD_URL = https://food-del-app-8knv.onrender.com
```

---

## ⚙️ Installation & Run Locally

```bash
git clone https://github.com/kuppireddybhageerathareddy1110/food-del-app.git
cd food-del-app
```

### Backend

```bash
cd backend
npm install
npm run server
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Admin Panel

```bash
cd admin
npm install
npm start
```

---

## 🔐 Authentication

| Role  | Capability                                                 |
| ----- | ---------------------------------------------------------- |
| User  | Register / Login using JWT                                 |
| Admin | Special login → Can add, delete food items & manage orders |

---

## ✨ Features

### User App (Frontend)

✔ Browse food categories
✔ Add to cart
✔ Secure login/signup
✔ Place orders
✔ Track order status
✔ Responsive UI

### Admin Dashboard

✔ View all orders of all users
✔ Update order status (Placed → Preparing → Out for delivery → Delivered)
✔ Add new food items
✔ Delete food from menu
✔ Image uploads supported

### Backend API

✔ Fully protected routes with JWT
✔ Proper token validation
✔ Secure password hashing
✔ Admin verification middleware

---

## 🔄 Application Workflow

```
User → Browse Food → Add to Cart → Checkout → Payment (COD/Simple Checkout) →
Backend stores Order → Admin views Order → Updates status →
User sees real-time order progress!
```

---

## 📌 API Endpoints Summary

| Method | Route                | Description          |
| ------ | -------------------- | -------------------- |
| POST   | `/api/user/login`    | User Login           |
| POST   | `/api/user/register` | New User Signup      |
| GET    | `/api/food/list`     | Food List            |
| POST   | `/api/cart/add`      | Add to cart          |
| POST   | `/api/order/place`   | Place order          |
| GET    | `/api/admin/orders`  | Admin get all orders |
| POST   | `/api/food/add`      | Admin add food item  |

📎 + Many more…

---

## 🖼️ Image Hosting

Uploaded images are served from backend:

📌 `https://food-del-app-8knv.onrender.com/images/<filename>`

---

## 🔧 Future Enhancements (Optional)

* Online Payments (Razorpay/Stripe)
* Order Live Tracking with Pusher/WebSockets
* Multi-Admin Roles
* Search + Filter + Sorting foods
* Admin analytics dashboard

---

## 🙌 Contributors

👤 **Kuppireddy Bhageeratha Reddy** (Full-Stack Developer)

---


## 🏗️ System Architecture Diagram (MERN)

```
┌───────────────────────────┐
│        MongoDB Atlas      │
│  (Database - Orders/Food) │
└───────────────▲──────────┘
                │
                │ Mongoose (ORM)
                │
        ┌───────┴────────┐
        │   Backend API  │
        │ (Node + Express│
        │ JWT, Bcrypt    │
        └───────▲────────┘
                │ REST API JSON
     ┌──────────┴───────────────┐
     │                          │
     │                          │
┌────┴──────┐             ┌─────┴──────┐
│ Frontend  │             │ Admin Panel│
│ React App │             │ React App  │
│ Users     │             │ Admin Auth │
│ Cart      │             │ Manage Food│
│ Orders    │             │ Orders Mgt │
└───────────┘             └────────────┘
     ▲                           ▲
     │                           │
     │ LocalStorage JWT Token    │
     │                           │
     └───────── Authentication ──┘
```

---

## 🔄 Workflow / User Journey Diagram

```
User Opens App
       │
       ▼
Login / Signup
       │
       ▼
Browse Food Menu
       │
       ▼
Add Items to Cart
       │
       ▼
Checkout & Place Order
       │
       ▼
Payment (Simple COD)
       │
       ▼
Order Created in Database
       │
       ▼
Admin Panel Displays Orders
       │
       ▼
Admin Updates Order Status
       │
       ▼
User Views Live Status Updates
       │
       ▼
Order Delivered 🎉
```

---

### ⭐ Admin Flow

```
Admin Login
     │
     ▼
Add Food Items → (Stored in MongoDB)
     │
     ▼
View All Customer Orders
     │
     ▼
Update Status (Preparing → Out for Delivery → Delivered)
     │
     ▼
Users See Updated Status
```

---

<img width="1761" height="843" alt="image" src="https://github.com/user-attachments/assets/30cc08b6-7a3a-4050-9f5c-45170ab6f8f5" />
<img width="1638" height="850" alt="image" src="https://github.com/user-attachments/assets/3eb8daac-722c-408e-8cfe-3cd2052ac441" />
<img width="1545" height="791" alt="image" src="https://github.com/user-attachments/assets/ff8b3f43-f6ca-47a1-bf98-9f8de8b61c81" />
<img width="1786" height="874" alt="image" src="https://github.com/user-attachments/assets/9f4dde9a-6e91-44f8-8930-eb689a3abea6" />
<img width="1826" height="682" alt="image" src="https://github.com/user-attachments/assets/63feda34-f582-4696-abe3-216dfe18fd4b" />
<img width="1371" height="613" alt="image" src="https://github.com/user-attachments/assets/7b727880-450f-4ed1-a18e-adbadcc59475" />

<img width="1656" height="685" alt="image" src="https://github.com/user-attachments/assets/6dccfecd-b603-4670-9a3b-0c7d0f9f9147" />
<img width="1811" height="749" alt="image" src="https://github.com/user-attachments/assets/e2501965-d40f-4332-b97a-e6dd26cdc766" />



<img width="1434" height="677" alt="image" src="https://github.com/user-attachments/assets/c80a242f-74de-4a40-a409-0c10afedb2d7" />
<img width="1798" height="886" alt="image" src="https://github.com/user-attachments/assets/74d42b37-0bd0-4a8a-b833-4978afe25829" />
<img width="1188" height="694" alt="image" src="https://github.com/user-attachments/assets/313f8f10-a727-46e6-90cf-cf3037369274" />


