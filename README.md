# JobTrack — Full-Stack Job Application Tracker

A clean MERN stack web application to track job applications with live search, status filtering, and cloud persistence using MongoDB Atlas.

## Tech Stack
- **Frontend:** React (Vite), CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Mongoose)

## Features
- Add, edit, and delete job applications
- Live search by company, position, or location
- Filter applications by status (`Applied`, `Interview`, `Offer`, `Rejected`)
- Summary stats cards (Total, Applied, Interview, Offers)

## How to Run Locally

### 1. Backend
```bash
cd backend
npm install
# Create a .env file with PORT=5000 and MONGO_URI=<your_mongodb_uri>
npx nodemon server.js