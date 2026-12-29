import { DataTypes, Sequelize } from "sequelize";

export default function createBookModel(
  sequelize: Sequelize,
  types: typeof DataTypes
) {
  const Book = sequelize.define(
    "Book",
    {
      b_id: {
        type: types.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },

      title: {
        type: types.STRING(200),
        allowNull: false,
        validate: {
          notEmpty: {
            msg: "Book title is required.",
          },
          len: {
            args: [2, 200],
            msg: "Enter a valid Book Title!",
          },
        },
      },

      a_id: {
        type: types.INTEGER,
        allowNull: false,
      },

      published_date: {
        type: types.DATEONLY,
        allowNull: true,
      },

      price: {
        type: types.DECIMAL(10, 2),
        allowNull: false,
      },
    },
    {
      tableName: "books",
      timestamps: true,
      createdAt: "createdAt",
      updatedAt: "updatedAt",
    }
  );

  (Book as any).associate = (models: any) => {
    Book.belongsTo(models.Author, {
      foreignKey: "a_id",
      as: "author",
    });

    Book.hasMany(models.OrderItem, {
      foreignKey: "b_id",
      as: "orderItems",
    });
  };

  return Book;
}