// services/order.service.js
import models, { sequelize } from '../models/index.js';
import { v4 as uuidv4 } from 'uuid';

export const createOrder = async (userId, { product_id, quantity, shipping_address }) => {
  const t = await sequelize.transaction();

  try {
    const product = await models.Product.findByPk(product_id, { transaction: t });
    if (!product) throw new Error('Product not found');

    if (product.stock < quantity) {
      throw new Error('Not enough stock');
    }

    const total = (Number(product.price) * quantity).toFixed(2);

    const order = await models.Order.create(
      {
        id: uuidv4(),
        order_number: `ORD-${Date.now()}`,
        user_id: userId,
        product_id,
        quantity,
        total_amount: total,
        shipping_address,
      },
      { transaction: t }
    );

    // decrease stock
    await product.update({ stock: product.stock - quantity }, { transaction: t });

    await t.commit();
    return order;
  } catch (err) {
    await t.rollback();
    throw err;
  }
};

export const getOrdersByUser = async (userId) => {
  return await models.Order.findAll({
    where: { user_id: userId },
    include: [
      { model: models.Product, attributes: ['name', 'price'] },
    ],
    order: [['createdAt', 'DESC']],
  });
};

export const getAllOrders = async () => {
  return await models.Order.findAll({
    include: [
      { model: models.User, attributes: ['full_name', 'email'] },
      { model: models.Product, attributes: ['name', 'price'] },
    ],
    order: [['createdAt', 'DESC']],
  });
};
