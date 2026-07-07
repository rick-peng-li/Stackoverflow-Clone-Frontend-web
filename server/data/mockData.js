let users = [
  { id: '1', username: 'admin', password: '$2a$10$wXJZfF3u7T3B7R8N9M0L1K', votes: 100, reputation: 500 },
  { id: '2', username: 'developer', password: '$2a$10$wXJZfF3u7T3B7R8N9M0L1K', votes: 50, reputation: 200 },
];

let posts = [
  {
    id: '1',
    title: 'How to learn React in 2024?',
    body: 'I want to learn React. What resources do you recommend?',
    tags: ['react', 'javascript', 'learning'],
    votes: 15,
    author_id: '1',
    author_name: 'admin',
    answers: 5,
    comments: [],
    createdAt: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    title: 'What is the best way to handle state in React?',
    body: 'I am confused about when to use useState vs useReducer vs Redux.',
    tags: ['react', 'state-management', 'redux'],
    votes: 8,
    author_id: '2',
    author_name: 'developer',
    answers: 3,
    comments: [],
    createdAt: '2024-01-16T14:20:00Z',
  },
];

let answers = [
  {
    id: '1',
    post_id: '1',
    body: 'You can start with the official React documentation. It is very comprehensive.',
    votes: 5,
    author_id: '2',
    author_name: 'developer',
    comments: [],
    createdAt: '2024-01-15T11:00:00Z',
  },
];

let tags = [
  { name: 'react', count: 150, description: 'React is a JavaScript library for building user interfaces.' },
  { name: 'javascript', count: 200, description: 'JavaScript is a programming language.' },
  { name: 'redux', count: 80, description: 'Redux is a predictable state container.' },
];

let counters = {
  postId: 3,
  answerId: 2,
  commentId: 1,
  userId: 3,
};

module.exports = {
  users,
  posts,
  answers,
  tags,
  counters,
};
