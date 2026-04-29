# 🚀 Bike Repair & Service Backend (BRAS)

## 📌 Overview

This backend powers the Bike Repair & Service system.
It provides REST APIs for authentication, ticket management, and admin operations.

---

## 🛠 Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication
* bcrypt
* Swagger (API Documentation)

---

## 📁 Project Structure

```id="proj-structure"
src/
  controllers/
  routes/
  models/
  middleware/
  services/
  config/
  swagger.js
```

---

## ⚙️ Setup Instructions

### 1. Clone Repository

```bash id="clone-be"
git clone <your-backend-repo-link>
cd backend
```

---

### 2. Install Dependencies

```bash id="install-be"
npm install
```

---

### 3. Configure Environment Variables

Create a `.env` file:

```id="env-be"
PORT=5050
MONGO_URI=mongodb://127.0.0.1:27017/bras
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

---

## 🗄️ MongoDB Setup (Local)

1. Install MongoDB locally
2. Start MongoDB service
3. Ensure MongoDB is running on:

```id="mongo-local"
mongodb://127.0.0.1:27017
```

4. Database `bras` will be created automatically when the app runs

---

### Connection Handling

The application uses **Mongoose** to connect to MongoDB:

* Schema-based data modeling
* Built-in validation
* Async database operations

---

## ▶️ Run Server

```bash id="run-be"
npm run dev
```

Server will start at:

```id="server-url"
http://localhost:5050
```

---

## 🔐 Authentication APIs

| Method | Endpoint           | Description       |
| ------ | ------------------ | ----------------- |
| POST   | /api/auth/register | Register new user |
| POST   | /api/auth/login    | Login user        |

---

## 🎫 Ticket APIs

| Method | Endpoint                | Description           |
| ------ | ----------------------- | --------------------- |
| POST   | /api/tickets            | Create ticket         |
| GET    | /api/tickets            | Get tickets           |
| PATCH  | /api/tickets/:id/status | Update status (Admin) |

---

## 🔐 Authorization

* **User**

  * Create tickets
  * View own tickets

* **Admin**

  * View all tickets
  * Update ticket status

---

## 📊 Database Models

### User

* name
* email
* password
* role (user/admin)

---

### Ticket

* user (reference)
* bikeModel
* issueDescription
* status
* aiSuggestion

---

## 🤖 AI Integration

* AI suggestions generated using service layer
* Currently mock implementation

---

## 📄 API Documentation (Swagger)

Swagger UI available at:

```id="swagger-url"
http://localhost:5050/api-docs
```

---



## 👨‍💻 Author

Developed as part of full-stack assignment.
