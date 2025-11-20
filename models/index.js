// models/index.js
import { Sequelize, DataTypes } from 'sequelize';
import config from '../config/config.cjs';

import UserModel from './user.model.js';
import ProductModel from './product.model.js';
import OrderModel from './order.model.js';

const env = process.env.NODE_ENV || 'development';
const conf = config[env];

// Initialize Sequelize WITHOUT dialectModule
const sequelize = new Sequelize(
  conf.database,
  conf.username,
  conf.password,
  {
    host: conf.host,
    port: conf.port,
    dialect: conf.dialect,   //always postgres
    logging: env !== 'production' ? console.log : false,
    define: {
      underscored: true,
      timestamps: true, // creates created_at and updated_at
      paranoid: true,   // enables soft deletes (deleted_at)
    },
  }
);

const models = { 
  User: UserModel(sequelize, DataTypes), 
  Product: ProductModel(sequelize, DataTypes), 
  Order: OrderModel(sequelize, DataTypes), 
};

// associations 
models.User.hasMany(models.Order, { foreignKey: 'user_id' }); 
models.Order.belongsTo(models.User, { foreignKey: 'user_id' }); 

models.Product.hasMany(models.Order, { foreignKey: 'product_id' }); 
models.Order.belongsTo(models.Product, { foreignKey: 'product_id' });

export { sequelize }; export default models;