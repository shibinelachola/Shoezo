require('dotenv').config();

const express = require('express');
const cors = require('cors');
const db = require('./db/index');
const routes = require('./routes');

const serverName = express();

serverName.use(express.json());
serverName.use(
  cors({
    origin: ['http://localhost:5173', 'https://shoezo.vercel.app'],
    credentials: true,
  })
);
serverName.use(routes);

serverName.get('/student', (req, res) => {
  try {
    return res.status(200).json('working');
  } catch (error) {
    return res.status(500).json(error);
  }
});

const port = process.env.PORT || 5000;

serverName.listen(port, () => {
  console.log(`server is running http://localhost:${port}`);
});
