
const mysql = require("mysql2/promise");

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "joe123",
    database: "contacts1",
    port: 3306
});

db.getConnection()
    .then(connection => {
        console.log("MySQL database connected successfully!");
        connection.release();
    })
    .catch(error => {
        console.log("MySQL connection failed:", error.message);
    });

module.exports = db;
