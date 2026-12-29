import { DataTypes, Sequelize } from "sequelize";

export default function createOrderItemModel(
  sequelize: Sequelize,
  types: typeof DataTypes
) {
  const OrderItem = sequelize.define(
    "OrderItem",
    {
      o_id: {
        type: types.INTEGER,
        allowNull: false,
        primaryKey: true,
      },
      b_id: {
        type: types.INTEGER,
        allowNull: false,
        primaryKey: true,
      },
      quantity: {
        type: types.INTEGER,
        allowNull: false,
        defaultValue: 1,
      },
      sold_price: {
        type: types.DECIMAL(10, 2),
        allowNull: false,
      },
    },
    {
      tableName: "order_items",
      timestamps: false,
    }
  );

  (OrderItem as any).associate = (models: any) => {
    OrderItem.belongsTo(models.Order, {
      foreignKey: "o_id",
      as: "order",
    });

    OrderItem.belongsTo(models.Book, {
      foreignKey: "b_id",
      as: "book",
    });
  };

  return OrderItem;
}