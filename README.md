# Teacher Management System (Full-Stack)

A professional Teacher Management application built with **React (Vite)** and **CodeIgniter 4**, featuring JWT Authentication and a 1-1 MySQL database relationship.

## 🚀 Features
* **JWT Authentication:** Secure login and protected routes.
* **1-1 Relationship:** Links `auth_user` and `teachers` tables.
* **Single POST API:** Registration handles data for both tables in one transaction.
* **Professional UI:** Clean DataTables and Navigation.

## 🛠️ Tech Stack
* **Frontend:** React.js, Axios, React Router.
* **Backend:** PHP (CodeIgniter 4), JWT (Firebase).
* **Database:** MySQL.

---

## 📂 Project Structure
* `/frontend` - React application.
* `/backend`  - CodeIgniter 4 API.
* `/database` - Contains `database_export.sql`.

---

## ⚙️ Setup Instructions

### 1. Database Setup
1. Open **phpMyAdmin**.
2. Create a new database named `teacher_portal`.
3. Import the file located at `/database/database_export.sql`.

### 2. Backend Setup (CodeIgniter)
1. Navigate to the `/backend` folder.
2. Run `composer install`.
3. Configure your `.env` file with your database credentials.
4. Start the server:
   ```bash
   php spark serve
