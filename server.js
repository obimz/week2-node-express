require("dotenv").config();
const express = require('express');
const app = express();
app.use(express.json());

const PORT = process.env.PORT;

//Custom middlewarefor logging request
app.use((req, res, next) => {
  //log every request
  console.log( `${req.method} ${req.url} - ${new Date()}` );
  next() //pass to the next handler
});

app.get('/', (req, res) => res.send('MY WEEK 2 API'));

app.post('/user', (req, res) => {
    const { name, email } = req.body || {};
    if (!name || !email) return res.status(400).json({ error: 'Name and email are required' });
    //simulate saving user to database
    res.status(201).json({ message: `Hello ${name}` });
});

app.get('/user/:id', (req, res) => {
    res.send({ id: req.params.id, name: `User ${req.params.id} profile` });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));