🚀 MERN SaaS Landing Page + Dashboard

This project was built as part of a Frontend Shortlisting Assignment.
It includes a pixel-accurate landing page based on Figma and a functional dashboard with authentication and user management.

The focus of this project was:

Clean UI implementation

Reusable components

Real UI behavior

Good project structure

🔗 Overview

The application includes two main parts:

1. Landing Page

Pixel-close implementation of the provided Figma design

Fully responsive

Hover and focus interactions

2. Dashboard

Demo authentication

Protected routes

Users management with API integration

Theme settings

✨ Features
Landing Page

Pixel-close layout based on Figma

Gradient UI and modern design

Responsive for mobile, tablet and desktop

Interactive buttons and sections

Authentication (Demo Mode)

Login and Signup pages

Any email/password works (for demo purpose)

Token stored in localStorage

Protected dashboard routes

Logout functionality

Dashboard

Summary cards

Users page with:

API data (JSONPlaceholder)

Search by name/email

Sort (A–Z / Z–A)

Client-side pagination

User detail modal

Settings page:

Profile form

Dark / Light theme toggle

🛠️ Tech Stack
Frontend

React (Vite)

Tailwind CSS

React Router

Axios

Context API

Lucide Icons

Backend (Optional)

Node.js

Express

MongoDB

JWT Authentication

Note: The project works fully in demo mode even without backend.



saas-mern-project
│
├── frontend
│   ├── components
│   ├── pages
│   ├── context
│   ├── api
│   └── routes
│
└── backend
    ├── controllers
    ├── models
    ├── routes
    └── middleware


▶️ Run the Project
Frontend
cd frontend
npm install
npm run dev


Open:

http://localhost:5173


Backend (Optional)
cd backend
npm install
npm run dev


Runs on:

http://localhost:5000


📡 External API Used
https://jsonplaceholder.typicode.com/users