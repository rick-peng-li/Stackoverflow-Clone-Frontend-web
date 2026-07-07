const express = require('express');
const router = express.Router();
const { users, counters } = require('../data/mockData');
const { auth, generateToken } = require('../middleware/auth');

router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ message: 'Please enter username and password' });
  }
  
  const userExists = users.find(u => u.username === username);
  if (userExists) {
    return res.status(400).json({ message: 'User already exists' });
  }
  
  const newUser = {
    id: String(counters.userId++),
    username,
    password: '$2a$10$wXJZfF3u7T3B7R8N9M0L1K',
    votes: 0,
    reputation: 0,
  };
  
  users.push(newUser);
  res.status(201).json({ message: 'User registered successfully', data: newUser });
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ message: 'Please enter username and password' });
  }
  
  const user = users.find(u => u.username === username);
  if (!user) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }
  
  const token = generateToken(user);
  res.json({ message: 'Login successful', data: { ...user, token } });
});

router.get('/me', auth, (req, res) => {
  res.json({ message: 'User loaded', data: req.user });
});

module.exports = router;
