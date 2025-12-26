# 🔐 PassOG — Password Manager

PassOG is a secure and minimal **Password Manager application** built to store and manage website credentials.  
The project is implemented in **two different storage versions** to demonstrate both **client-side persistence** and **database-backed storage**.

This repository contains **two separate implementations of the same application**, each focusing on a different data storage approach.

---

## 📂 Project Variants

### 1️⃣ PassOG — LocalStorage Version
- Stores passwords securely in the browser using **localStorage**
- No backend required
- Fast and lightweight
- Ideal for understanding client-side persistence

### 2️⃣ PassOG — MongoDB Version
- Stores passwords in **MongoDB**
- Backend-powered architecture
- Demonstrates API integration and database CRUD operations
- More scalable and production-oriented

---

## 🚀 Features (Both Versions)

- Add new credentials (site, username, password)
- Edit existing credentials
- Delete stored credentials
- Persistent data storage
- Clean and responsive UI
- User-friendly interface

---

## 🛠 Tech Stack

### Frontend
- React
- Tailwind CSS
- JavaScript (ES6+)

### Backend (MongoDB Version)
- Node.js
- Express.js
- MongoDB
- REST APIs

---
📸 Preview  

<img src="./project-snaps/img1.jpg" alt="Home page" />
<img src="./project-snaps/img2.jpg" alt="Home page 2" />
<img src="./project-snaps/phone-view.jpg" alt="Phone view" />

---


## 📁 Repository Structure

passOG-password-manager/

├── passog-localstorage/

│ ├── src/

│ ├── package.json

├── passog-mongodb/

│ ├── backend/

│ ├── src/

│ ├── package.json

└── README.md


---

## ⚙️ Setup & Run Locally

### ▶ LocalStorage Version

Navigate to the folder:

```bash
cd passog-localstorage
```
Install dependencies:
```
npm install
```
Run the app:
```
npm run dev
```

--- 

### ▶ MongoDB Version
Navigate to the folder:
```
cd passog-mongodb
```

Install dependencies:
```
npm install
```

Configure environment variables:
```
MONGO_URI=your_mongodb_connection_string
PORT=3000
```
Start backend & frontend:
```
npm run dev
```
---

## 🎯 Learning Outcomes
- Implemented CRUD functionality using React
- Compared client-side vs database-based persistence
- Worked with REST APIs and MongoDB
- Improved project structuring and separation of concerns
- Built a real-world utility-focused application

# ⚠️ Disclaimer

This project is built for learning and demonstration purposes.
It is not intended for storing sensitive or production-level credentials.