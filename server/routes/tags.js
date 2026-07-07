const express = require('express');
const router = express.Router();
const { tags, posts } = require('../data/mockData');

router.get('/', (req, res) => {
  res.json({ message: 'Tags fetched', data: tags });
});

router.get('/:tagName', (req, res) => {
  const tag = tags.find(t => t.name.toLowerCase() === req.params.tagName.toLowerCase());
  if (!tag) return res.status(404).json({ message: 'Tag not found' });
  
  const tagPosts = posts.filter(p => 
    p.tags.some(t => t.toLowerCase() === req.params.tagName.toLowerCase())
  );
  res.json({ message: 'Tag fetched', data: { ...tag, posts: tagPosts } });
});

module.exports = router;
