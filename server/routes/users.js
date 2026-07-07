const express = require('express');
const router = express.Router();
const { users, posts, answers } = require('../data/mockData');

router.get('/', (req, res) => {
  res.json({ message: 'Users fetched', data: users });
});

router.get('/:id', (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  
  const userPosts = posts.filter(p => p.author_id === user.id);
  const userAnswers = answers.filter(a => a.author_id === user.id);
  
  res.json({ message: 'User profile fetched', data: { ...user, posts: userPosts, answers: userAnswers } });
});

module.exports = router;
