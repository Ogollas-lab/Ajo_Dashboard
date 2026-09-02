import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {
  try {
    // In a real production app, this would likely use an httpOnly cookie
    // For this prototype, we'll support both Bearer token and cookies
    let token = req.headers.authorization?.split(' ')[1];
    
    if (!token && req.cookies) {
      token = req.cookies.token;
    }

    if (!token) {
      return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'super-secret-jwt-key-replace-in-production');
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Invalid or expired token' } });
  }
};

export const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ success: false, error: { code: 'FORBIDDEN', message: 'Insufficient permissions' } });
    }
    next();
  };
};
