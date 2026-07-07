const express = require('express');
const router = express.Router();
const { answers, posts, counters } = require('../data/mockData');
const { auth } = require('../middleware/auth');

router.get('/:postId', (req, res) => {
  const postAnswers = answers.filter(a => a.post_id === req.params.postId);
  res.json({ message: 'Answers fetched', data: postAnswers });
});

router.post('/:postId', auth, (req, res) => {
  const { body } = req.body;
  if (!body) return res.status(400).json({ message: 'Please enter answer body' });
  
  const post = posts.find(p => p.id === req.params.postId);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  
  const newAnswer = {
    id: String(counters.answerId++),
    post_id: req.params.postId,
    body,
    votes: 0,
    author_id: req.user.id,
    author_name: req.user.username,
    comments: [],
    createdAt: new Date().toISOString(),
  };
  
  answers.unshift(newAnswer);
  post.answers++;
  
  res.status(201).json({ message: 'Answer created successfully', data: newAnswer });
});

router.delete('/:answerId', auth, (req, res) => {
  const answerIndex = answers.findIndex(a => a.id === req.params.answerId);
  if (answerIndex === -1) return res.status(404).json({ message: 'Answer not found' });
  
  if (answers[answerIndex].author_id !== req.user.id) {
    return res.status(401).json({ message: 'Not authorized' });
  }
  
  const post = posts.find(p => p.id === answers[answerIndex].post_id);
  if (post) post.answers--;
  
  answers.splice(answerIndex, 1);
  res.json({ message: 'Answer deleted successfully' });
});

router.post('/vote/:id', auth, (req, res) => {
  const { voteType } = req.body;
  const answer = answers.find(a => a.id === req.params.id);
  
  if (!answer) return res.status(404).json({ message: 'Answer not found' });
  
  if (voteType === 'upvote') {
    answer.votes++;
  } else if (voteType === 'downvote') {
    answer.votes--;
  }
  
  res.json({ message: 'Vote recorded', data: answer });
});

module.exports = router;
