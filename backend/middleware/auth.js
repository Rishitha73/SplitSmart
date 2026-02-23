const jwt = require('jsonwebtoken');
require('dotenv').config();

const protect = (req, res, next) => {
  let token;

  // Get token from Authorization header: Bearer <token>
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  // If no token
  if (!token) {
    return res.status(401).json({
      message: 'Not authorized, no token'
    });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Set req.user to decoded (contains id from payload)
    req.user = decoded;
    
    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Not authorized, token failed'
    });
  }
};

module.exports = { protect };
