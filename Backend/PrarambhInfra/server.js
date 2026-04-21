require('dotenv').config();
const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const helmet = require('helmet');
const db  = require('./config/db');
const AuthRoute = require('./routes/AuthRoute')
const AuthRoutelogin = require('./routes/AuthRoute')

const app = express();

// --- MIDDLEWARE ---
app.use(helmet()); // Basic security headers for production
app.use(cors());   // Allows your React frontend to connect
app.use(express.json()); // Parses incoming JSON requests
app.use('/auth',AuthRoute)
app.use('/auth',AuthRoutelogin)


// // --- ROLE-BASED AUTH MIDDLEWARE ---
// const protect = (roles = []) => {
//   return (req, res, next) => {
//     const authHeader = req.headers.authorization;
//     const token = authHeader && authHeader.split(' ')[1];

//     if (!token) return res.status(401).json({ message: "No token provided" });

//     const jwt = require('jsonwebtoken');
//     jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
//       if (err) return res.status(403).json({ message: "Invalid token" });
      
//       req.user = decoded; // Contains id and role

//       if (roles.length && !roles.includes(req.user.role)) {
//         return res.status(403).json({ message: "Access denied: Unauthorized role" });
//       }
//       next();
//     });
//   };
// };



// // 1. Admin Work (Accessible only by Admin)
// app.get('/api/advisors', protect(['admin']), (req, res) => {
//   db.query('SELECT id, name, email FROM users WHERE role = "advisor"', (err, results) => {
//     if (err) return res.status(500).json(err);
//     res.json(results);
//   });
// });


app.get('/advisor',(req,res)=>{
  res.send('My api is correct')
})

// --- START SERVER ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});