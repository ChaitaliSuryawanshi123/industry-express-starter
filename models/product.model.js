// models/product.model.js
import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Product = sequelize.define('Product', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    sku: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    price: {
      // decimal/NUMERIC
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
      defaultValue: 0.0,
    },
    stock: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    categories: {
      // array-like JSONB for flexible categories
      type: DataTypes.JSONB,
      allowNull: true,
    },
    availability_status: {
      type: DataTypes.ENUM('in_stock', 'out_of_stock', 'discontinued'),
      allowNull: false,
      defaultValue: 'in_stock',
    },
    launch_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    rating: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    attributes: {
      // e.g. color, size — stored as JSONB for flexible schema
      type: DataTypes.JSONB,
    },
    created_by: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    updated_by: {
      type: DataTypes.UUID,
      allowNull: true,
    },
  });

  return Product;
};
