
// Vulnerable: concatenación directa de input del usuario en la consulta
const express = require('express');
const mysql = require('mysql');
const app = express();

app.get('/user', (req, res) => {
  const username = req.query.username; // input no validado
  const connection = mysql.createConnection({ host: 'localhost', user: 'root', password: '', database: 'test' });

  connection.query(`SELECT * FROM users WHERE name = '${username}'`, (err, results) => {
    if (err) return res.status(500).send('Error');
    res.json(results);
  });
});

app.listen(3000, () => console.log('Listening on 3000'));
``
