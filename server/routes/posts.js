const express = require('express');
const router = express.Router();
const { posts, answers, counters } = require('../data/mockData');
const { auth } = require('../middleware/auth');

router.get('/', (req, res) => {
  res.json({ message: 'Posts fetched', data: posts });
});

router.get('/:id', (req, res) => {
  const post = posts.find(p => p.id === req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  
  const postAnswers = answers.filter(a => a.post_id === post.id);
  res.json({ message: 'Post fetched', data: { ...post, answers: postAnswers } });
});

router.post('/', auth, (req, res) => {
  const { title, body, tags } = req.body;
  
  if (!title || !body) {
    return res.status(400).json({ message: 'Please enter title and body' });
  }
  
  const newPost = {
    id: String(counters.postId++),
    title,
    body,
    tags: tags || [],
    votes: 0,
    author_id: req.user.id,
    author_name: req.user.username,
    answers: 0,
    comments: [],
    createdAt: new Date().toISOString(),
  };
  
  posts.unshift(newPost);
  res.status(201).json({ message: 'Post created successfully', data: newPost });
});

router.delete('/:id', auth, (req, res) => {
  const postIndex = posts.findIndex(p => p.id === req.params.id);
  if (postIndex === -1) return res.status(404).json({ message: 'Post not found' });
  
  if (posts[postIndex].author_id !== req.user.id) {
    return res.status(401).json({ message: 'Not authorized' });
  }
  
  posts.splice(postIndex, 1);
  res.json({ message: 'Post deleted successfully' });
});

router.post('/vote/:id', auth, (req, res) => {
  const { voteType } = req.body;
  const post = posts.find(p => p.id === req.params.id);
  
  if (!post) return res.status(404).json({ message: 'Post not found' });
  
  if (voteType === 'upvote') {
    post.votes++;
  } else if (voteType === 'downvote') {
    post.votes--;
  }
  
  res.json({ message: 'Vote recorded', data: post });
});

router.get('/tag/:tagName', (req, res) => {
  const tagPosts = posts.filter(p => 
    p.tags.some(t => t.toLowerCase() === req.params.tagName.toLowerCase())
  );
  res.json({ message: 'Tag posts fetched', data: tagPosts });
});

module.exports = router;
