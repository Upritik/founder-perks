const jwt = require('jsonwebtoken');

// Creates a signed token that stores user id
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: '7d', // user stays logged in
  });
};

module.exports = generateToken;
