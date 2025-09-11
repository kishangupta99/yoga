const jwt = require('jsonwebtoken');

// This function acts as middleware to protect routes
module.exports = function (req, res, next) {
  // 1. Get token from the request header
  const token = req.header('x-auth-token');

  // 2. Check if no token exists
  if (!token) {
    // 401: Unauthorized
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  // 3. Verify the token if it exists
  try {
    // Decode the token using your secret
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the user from the payload to the request object
    req.user = decoded.user;
    
    // Call the next middleware or route handler
    next();
  } catch (err) {
    // If the token is not valid (e.g., expired, tampered with)
    res.status(401).json({ msg: 'Token is not valid' });
  }
};