// services/user.service.js
import models from '../models/index.js';

export const getUserById = async (id) => {
  return await models.User.findByPk(id, {
    attributes: { exclude: ['password'] },
  });
};

export const listUsers = async (filters = {}, pagination = {}) => {
  const { page = 1, limit = 10 } = pagination;
  const offset = (page - 1) * limit;
  const where = {};

  if (filters.role) where.role = filters.role;
  if (filters.is_active !== undefined) where.is_active = filters.is_active;

  const { count, rows } = await models.User.findAndCountAll({
    where,
    attributes: { exclude: ['password'] },
    limit: parseInt(limit),
    offset: parseInt(offset),
    order: [['createdAt', 'DESC']],
  });

  return { count, rows };
};
