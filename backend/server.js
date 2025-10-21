const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const { chats } = require('./data/data');

const app = express();
app.get('/', (req, res) => {
  res.send('Hello man9!');
});

app.get('/status', (req, res) => {
  res.json({ status: 'Server is running' });
});

app.get('/api/chat', (req, res) => {
  res.send(chats);
});

app.get('/api/chat/:id', (req, res) => {
  const singlechat = chats.find((c) => c._id === req.params.id);
  res.send(singlechat);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);  // Fixed template string syntax
});