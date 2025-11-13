// middlewares/auth.middleware.js
import jwt from 'jsonwebtoken';
import models from '../models/index.js';

const JWT_SECRET = process.env.JWT_SECRET || 'verysecret_string_change_me';

export const authenticate = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      const err = new Error('Authorization token missing');
      err.statusCode = 401;
      throw err;
    }
    const token = header.split(' ')[1];
    const payload = jwt.verify(token, JWT_SECRET);
    // attach user info (basic)
    req.user = { id: payload.sub, role: payload.role };
    next();
  } catch (err) {
    err.statusCode = 401;
    next(err);
  }
};

export const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    const userRole = req.user?.role;
    if (!userRole || !allowedRoles.includes(userRole)) {
      const err = new Error('Forbidden');
      err.statusCode = 403;
      return next(err);
    }
    next();
  };
};
