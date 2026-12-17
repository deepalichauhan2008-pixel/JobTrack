# JobTrack — Full-Stack Job Application Tracker

JobTrack is a full-stack MERN web application designed to help students and job seekers track their job applications in one centralized dashboard instead of messy spreadsheets.

## Features & Functionality
- **Full CRUD:** Add, view, edit, and delete job applications.
- **Live Search:** Search applications by company name, position, or location.
- **Status Filtering:** Filter jobs by `Applied`, `Interview`, `Offer`, or `Rejected`.
- **Dashboard Stats:** Real-time counts for Total, Applied, Interview, and Offer stages.
- **Validation & Error Handling:** Backend Mongoose schema validation and user-friendly frontend error messages.

## Technologies Used
- **Frontend:** React.js (Vite), CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Mongoose)
- **AI Tool:** Code0 VS Code Extension

## Application Architecture
```text
JobTrack/
├── backend/
│   ├── models/Job.js       # Mongoose schema & validation
│   ├── routes/jobs.js      # REST API routes (GET, POST, PUT, DELETE)
│   ├── server.js           # Express server & MongoDB connection
│   └── .env                # Environment variables (excluded via .gitignore)
└── frontend/
    └── src/
        ├── App.jsx         # Main React component, forms, filters & API calls
        └── App.css         # Responsive dashboard styling