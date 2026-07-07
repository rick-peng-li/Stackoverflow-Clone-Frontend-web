const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5001;

const authRoutes = require('./routes/auth');
const usersRoutes = require('./routes/users');
const postsRoutes = require('./routes/posts');
const answersRoutes = require('./routes/answers');
const commentsRoutes = require('./routes/comments');
const tagsRoutes = require('./routes/tags');

app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/posts', postsRoutes);
app.use('/api/posts/answers', answersRoutes);
app.use('/api/posts/comments', commentsRoutes);
app.use('/api/tags', tagsRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
