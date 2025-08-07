const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', // change as needed
  password: 'root', // change as needed
  database: 'nimapcurd'
});

module.exports = db;
