Employee Management Dashboard

A modern and responsive Employee Management Dashboard built using React.js with authentication, employee CRUD operations, search & filter, image upload preview, and print functionality.

Project Overview

This project provides a complete employee management solution including:

Login authentication (mock)

Dashboard with employee summary

Employee CRUD (Add, Edit, Delete)

Profile image upload with preview

Search and combined filtering

Active / Inactive toggle

Print employee list

Clean and modern UI

The application uses JSON Server as a mock backend API.

🛠 Tech Stack
Frontend

React.js

JavaScript (ES6)

React Router DOM

Axios

React Icons

CSS (separate modular files)

Backend (Mock API)

JSON Server

✨ Features
Authentication

Signup page with full authentication system

Login page with mock credentials

Protected dashboard route

Logout functionality

Dashboard

Total, Active, Inactive employee counts

Employee table with profile images

Toggle active/inactive status

Employee Management

Add employee

Edit employee

Delete employee (with confirmation)

Image upload preview

Form validation

Search & Filters

Search by name

Filter by gender

Filter by status

Combined filtering support

Print

Print employee list in clean layout

Folder Structure

employee-dashboard/
 ├─ backend/
 │   └─ db.json
 ├─ src/
 │   ├─ api/
 │   ├─ components/
 │   ├─ pages/
 │   ├─ styles/
 │   ├─ routes/
 │   └─ App.jsx
 └─ package.json

Setup Instructions
Clone Repository
git clone <your-repository-url>
cd employee-dashboard

Install Dependencies
npm install

Setup JSON Server
Create backend folder:
mkdir backend
cd backend
touch db.json

Sample db.json
{
  "employees": [],
  "users": [
    {
      "id": 1,
      "email": "admin@test.com",
      "password": "test@123"
    }
  ]
}

Run JSON Server:
npx json-server --watch db.json --port 5000

Start React App
Open another terminal:
npm start

Login Credentials
Email: admin@test.com
Password: test@123