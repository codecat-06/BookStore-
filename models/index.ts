import { DataTypes, Sequelize } from "sequelize";
import config from "../config/config.json";

import createAuthorModel from "./author";
import createBookModel from "./book";
import createEmployeeModel from "./employee";
import createCustomerModel from "./customer";
import createOrderModel from "./order";
import createOrderItemModel from "./orderItem";

const databaseConfig = config.development;

export const sequelize = new Sequelize(
  databaseConfig.database,
  databaseConfig.username,
  databaseConfig.password,
  {
    host: databaseConfig.host,
    port: databaseConfig.port,
    dialect: "mysql",
    logging: false,
  }
);

export const Author = createAuthorModel(sequelize, DataTypes);
export const Book = createBookModel(sequelize, DataTypes);
export const Employee = createEmployeeModel(sequelize, DataTypes);
export const Customer = createCustomerModel(sequelize, DataTypes);
export const Order = createOrderModel(sequelize, DataTypes);
export const OrderItem = createOrderItemModel(sequelize, DataTypes);

const models: any = {
  Author,
  Book,
  Employee,
  Customer,
  Order,
  OrderItem,
};

Object.values(models).forEach((model: any) => {
  if (model.associate) {
    model.associate(models);
  }
});

export default models;