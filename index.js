const express = require('express');
const mysql = require('mysql2');
const app = express();
const port = 3000;

// Create MySQL connection
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',        // use your MySQL password
  database: 'learning' // your database name
});

// Connect to MySQL
connection.connect((err) => {
  if (err) {
    console.log('Database not connected:', err.message);
  } else {
   }
});

 app.get('/register', (req, res) => {
  const sql = 'SELECT * FROM register';
  connection.query(sql, (err, data) => {
    if (err) {
      console.log('Fetching data error:', err);
    } else {
      res.json(data);
    }
  });
});

 app.listen(port, () => {
  console.log(`App is running on http://localhost:${port}`);
});
