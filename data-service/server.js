const express = require('express');
const dotenv = require('dotenv');
const authMiddleware = require('./authMiddleware');
dotenv.config();

const app = express();
app.use(express.json());

const data = [];

app.get('/', (req, res) => res.send('Data Service aktif'));

app.get('/data', authMiddleware, (req, res) => {
  res.json({ user: req.user.username, data });
});

app.post('/data', authMiddleware, (req, res) => {
  const item = req.body.name;
  data.push({ owner: req.user.username, name: item });
  res.status(201).json({ message: 'Data ditambahkan', item });
});

app.listen(process.env.PORT, () => {
  console.log(`Data Service running on port ${process.env.PORT}`);
});
