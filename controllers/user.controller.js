// controllers/user.controller.js
import * as UserService from '../services/user.service.js';

export const getProfile = async (req, res) => {
  const user = await UserService.getUserById(req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
};

export const listUsers = async (req, res) => {
  const { page, limit, role } = req.query;
  const result = await UserService.listUsers({ role }, { page, limit });
  res.json({
    total: result.count,
    users: result.rows,
  });
};
