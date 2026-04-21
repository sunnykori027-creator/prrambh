// db.js

const mysql = require("mysql2/promise");

// Create connection pool
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "rolebased",
  port: 3307,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test connection
(async () => {
  try {
    // A simple query to test the connection
    await db.query('SELECT 1');
    console.log("MySQL Promise Connected Successfully ✅");
  } catch (err) {
    console.error("Database promise connection failed ❌");
    console.error(err);
  }
})();

module.exports = db;