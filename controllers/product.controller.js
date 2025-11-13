// controllers/product.controller.js
import * as ProductService from '../services/product.service.js';

export const createProduct = async (req, res) => {
  const created = await ProductService.createProduct(req.body, req.user?.id);
  res.status(201).json(created);
};

export const listProducts = async (req, res) => {
  const { q, minPrice, maxPrice, category, page, limit } = req.query;
  const result = await ProductService.listProducts(
    { q, minPrice, maxPrice, category },
    { page, limit }
  );
  res.json({
    total: result.count,
    products: result.rows,
  });
};

export const getProductById = async (req, res) => {
  const product = await ProductService.getProductById(req.params.id);
  if (!product) return res.status(404).json({ error: 'Not found' });
  res.json(product);
};
