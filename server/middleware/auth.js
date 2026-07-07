const { users } = require('../data/mockData');

const generateToken = (user) => {
  return 'mock_token_' + user.id;
};

const verifyToken = (token) => {
  const userId = token.replace('mock_token_', '');
  return users.find(u => u.id === userId);
};

const auth = (req, res, next) => {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).json({ message: 'No token, authorization denied' });
  
  const user = verifyToken(token);
  if (!user) return res.status(401).json({ message: 'Token is not valid' });
  
  req.user = user;
  next();
};

module.exports = { auth, generateToken, verifyToken };
