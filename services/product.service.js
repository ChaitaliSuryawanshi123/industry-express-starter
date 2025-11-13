// services/product.service.js
import models from '../models/index.js';
import { Op, Sequelize } from 'sequelize';

export const createProduct = async (data, userId) => {
  return await models.Product.create({
    ...data,
    created_by: userId,
  });
};

export const getProductById = async (id) => {
  return await models.Product.findByPk(id);
};

export const listProducts = async (filters = {}, pagination = {}) => {
  const { q, category, minPrice, maxPrice } = filters;
  const { page = 1, limit = 10 } = pagination;
  const where = {};

  if (q) {
    where[Op.or] = [
      { name: { [Op.iLike]: `%${q}%` } },
      { description: { [Op.iLike]: `%${q}%` } },
    ];
  }
  if (minPrice || maxPrice) {
    where.price = {};
    if (minPrice) where.price[Op.gte] = minPrice;
    if (maxPrice) where.price[Op.lte] = maxPrice;
  }
  if (category) {
    where[Op.and] = Sequelize.literal(`categories @> '[\"${category}\"]'`);
  }

  const offset = (page - 1) * limit;
  return await models.Product.findAndCountAll({
    where,
    limit,
    offset,
    order: [['createdAt', 'DESC']],
  });
};
