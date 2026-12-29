import { DataTypes, Sequelize } from "sequelize";

export default function createOrderModel(
  sequelize: Sequelize,
  types: typeof DataTypes
) {
  const Order = sequelize.define(
    "Order",
    {
      o_id: {
        type: types.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      c_id: {
        type: types.INTEGER,
        allowNull: false,
      },
      e_id: {
        type: types.INTEGER,
        allowNull: false,
      },
      total_amt: {
        type: types.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },
      address: {
        type: types.STRING(500),
        allowNull: false,
      },
      o_date: {
        type: types.DATE,
        allowNull: false,
        defaultValue: types.NOW,
      },
      o_status: {
        type: types.ENUM(
          "Order Confirmed",
          "In-Process",
          "Order Cancelled",
          "Shipped",
          "In-Transit",
          "Out for Delivery",
          "Delivered"
        ),
        allowNull: false,
        defaultValue: "Order Confirmed",
      },
    },
    {
      tableName: "orders",
      timestamps: false,
    }
  );

  (Order as any).associate = (models: any) => {
    Order.belongsTo(models.Customer, {
      foreignKey: "c_id",
      as: "customer",
    });

    Order.belongsTo(models.Employee, {
      foreignKey: "e_id",
      as: "employee",
    });

    Order.hasMany(models.OrderItem, {
      foreignKey: "o_id",
      as: "orderItems",
    });
  };

  return Order;
}