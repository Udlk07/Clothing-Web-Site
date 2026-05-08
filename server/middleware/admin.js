
const User = require('../models/User');

module.exports = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    
    // Check if user is admin (for simplicity we're checking by email)
    // In a real app, you would have a role field in the user model
    if (user.email !== 'admin@example.com') {
      return res.status(403).json({ message: 'Access denied. Admin only.' });
    }
    
    next();
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
