const express = require('express');
const router = express.Router();
const { posts, answers, counters } = require('../data/mockData');
const { auth } = require('../middleware/auth');

router.get('/:postId', (req, res) => {
  const post = posts.find(p => p.id === req.params.postId);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  
  res.json({ message: 'Comments fetched', data: post.comments });
});

router.post('/:postId', auth, (req, res) => {
  const { body } = req.body;
  if (!body) return res.status(400).json({ message: 'Please enter comment body' });
  
  const post = posts.find(p => p.id === req.params.postId);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  
  const newComment = {
    id: String(counters.commentId++),
    post_id: req.params.postId,
    body,
    author_id: req.user.id,
    author_name: req.user.username,
    createdAt: new Date().toISOString(),
  };
  
  post.comments.push(newComment);
  res.status(201).json({ message: 'Comment created successfully', data: newComment });
});

router.delete('/:commentId', auth, (req, res) => {
  let commentDeleted = false;
  
  for (const post of posts) {
    const commentIndex = post.comments.findIndex(c => c.id === req.params.commentId);
    if (commentIndex !== -1) {
      if (post.comments[commentIndex].author_id !== req.user.id) {
        return res.status(401).json({ message: 'Not authorized' });
      }
      post.comments.splice(commentIndex, 1);
      commentDeleted = true;
      break;
    }
  }
  
  if (!commentDeleted) {
    for (const answer of answers) {
      const commentIndex = answer.comments.findIndex(c => c.id === req.params.commentId);
      if (commentIndex !== -1) {
        if (answer.comments[commentIndex].author_id !== req.user.id) {
          return res.status(401).json({ message: 'Not authorized' });
        }
        answer.comments.splice(commentIndex, 1);
        commentDeleted = true;
        break;
      }
    }
  }
  
  if (!commentDeleted) {
    return res.status(404).json({ message: 'Comment not found' });
  }
  
  res.json({ message: 'Comment deleted successfully' });
});

module.exports = router;
