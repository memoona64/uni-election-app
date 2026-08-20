# 🗳️ University Election App

A full-stack **MERN** web application that lets registered voters view active university elections, browse candidates, and cast votes securely — with real-time vote counts and admin-level election management.

---

## ✨ Features

- 🔐 **Voter registration & login** with hashed passwords (bcrypt) and JWT-based authentication
- 🗳️ **One vote per election per voter** — tracked via `votedElections` on each voter's profile
- 🏛️ **Election management** — create, update, and delete elections (title, description, thumbnail)
- 👤 **Candidate management** — add/remove candidates per election, each with photo, name, and motto
- 📊 **Live vote counting** — candidate vote counts update on each cast vote
- ☁️ **Image uploads via Cloudinary** for candidate photos and election thumbnails
- 🛡️ **Protected routes** — all election/candidate/voter data routes require authentication middleware
- 📱 **Responsive React frontend** with Redux Toolkit for state management and React Router for navigation

---

## 🛠️ Tech Stack

**Frontend:** React 19, Redux Toolkit, React Router, Axios, React Icons, Vite  
**Backend:** Node.js, Express 5, Mongoose (MongoDB)  
**Auth & Security:** JWT, bcryptjs  
**Media Storage:** Cloudinary  
**Other:** express-fileupload, uuid, dotenv, cors
