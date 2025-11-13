// controllers/order.controller.js
import * as OrderService from '../services/order.service.js';

import models from '../models/index.js';

export const createProductAndOrder = async (req, res) => {
  const t = await models.sequelize.transaction();
  try {
    const product = await models.Product.create(req.body, { transaction: t });
    const order = await OrderService.createOrder(req.user.id, {
      product_id: product.id,
      quantity: 1,
      shipping_address: req.body.shipping_address,
    });
    await t.commit();
    res.status(201).json({ success: true, data: { product, order } });
  } catch (error) {
    await t.rollback();
    res.status(500).json({ success: false, message: error.message });
  }
};


export const createOrder = async (req, res) => {
  const order = await OrderService.createOrder(req.user.id, req.body);
  res.status(201).json(order);
};

export const getMyOrders = async (req, res) => {
  const orders = await OrderService.getOrdersByUser(req.user.id);
  res.json(orders);
};

export const getAllOrders = async (req, res) => {
  const orders = await OrderService.getAllOrders();
  res.json(orders);
};
