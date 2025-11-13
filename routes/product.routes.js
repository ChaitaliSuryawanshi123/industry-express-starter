// routes/product.routes.js
import express from 'express';
import { authenticate, authorize } from '../middlewares/auth.middleware.js';
import {
  createProduct,
  getProductById,
  listProducts
} from '../controllers/product.controller.js';
import validate from '../middlewares/validate.middleware.js';
import Joi from 'joi';

const router = express.Router();

const createProductSchema = Joi.object({
  sku: Joi.string().required(),
  name: Joi.string().required(),
  description: Joi.string().allow('', null),
  price: Joi.number().precision(2).required(),
  stock: Joi.number().integer().required(),
  categories: Joi.array().items(Joi.string()).optional(),
  availability_status: Joi.string().valid('in_stock', 'out_of_stock', 'discontinued'),
  launch_date: Joi.date().optional(),
  attributes: Joi.object().optional(),
});

// public listing
router.get('/', listProducts);
router.get('/:id', getProductById);

// protected endpoints
router.post('/', authenticate, authorize('admin', 'manager'), validate(createProductSchema), createProduct);

export default router;
