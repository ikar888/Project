# 🍴 Bytes and Bites Backend API

This is the backend API for the **Bytes and Bites** application, built with **Node.js**, **Express**, and **MongoDB**.  
It provides secure user authentication and recipe management through a RESTful API.

---

## ✨ Features
- 🔐 User registration, login, and logout with **JWT authentication**
- 🔑 Password hashing with **bcrypt** for security
- 🛡️ Protected API routes requiring valid JWT tokens
- 📖 CRUD operations for user-specific recipes
- ⚠️ Proper error handling and status messaging

---

## 📂 Project Structure

- `controller/` → Controllers for user actions and recipe operations  
- `models/` → Mongoose schemas for User and Recipe  
- `routes/` → Express route definitions (auth & recipe endpoints)  
- `middleware/` → Authentication and error handling middleware  
- `database/` → MongoDB connection setup  
- `utils/` → Utility functions (token generation, cookie handling)  

---

## 🚀 Getting Started

### 1. Clone the repository
git clone <your-repo-url>
cd bytes-and-bites-backend


### 2. Install dependencies
npm install


### 3. Configure environment variables
Create a `.env` file in the root directory with:
MONGODB_URI=<your-mongodb-uri>
JWT_SECRET=<your-secret-key>
NODE_ENV=development


### 4. Run the app
npm run dev


The API will be available at: 👉 http://localhost:8000

---

## 📡 API Endpoints

### User Routes (`/api/v1/user`)
- `POST /signup` → Create a new user  
- `POST /login` → Authenticate and receive JWT cookie  
- `POST /logout` → Logout and clear JWT cookie  

### Dashboard Recipe Routes (`/api/v1/dashboardRecipe`) — Protected  
- `GET /viewRecipe` → Get all recipes for authenticated user  
- `POST /saveRecipe` → Save a new recipe  
- `PUT /editRecipe/:id` → Edit a recipe by ID  
- `DELETE /deleteRecipe/:id` → Delete a recipe by ID  

---

## 🔒 Security

- JWT token verification middleware protects dashboard routes  
- Cookies set with HTTP Only and SameSite attributes to mitigate XSS & CSRF  
- Passwords hashed using bcrypt before storage  

---

## 📦 Dependencies

- Express  
- Mongoose  
- bcrypt  
- jsonwebtoken  
- Helmet  
- CORS  
- Morgan  
- dotenv  

---

## 🛠️ Future Improvements

- Role-based access control (admin vs user)  
- Recipe image uploads  
- Unit & integration tests  
- Deployment scripts for cloud hosting  

---

## 👨‍💻 Author

Developed for the Bytes and Bites application. Feel free to contribute or open issues to improve the project!