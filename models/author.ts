import { DataTypes, Sequelize } from "sequelize";

export default function createAuthorModel(
  sequelize: Sequelize,
  types: typeof DataTypes
) {
  const Author = sequelize.define(
    "Author",
    {
      a_id: {
        type: types.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },

      a_name: {
        type: types.STRING(200),
        allowNull: false,
        validate: {
          notEmpty: {
            msg: "Author name is required.",
          },
          is: {
            args: /^[A-Za-z\s]+$/i,
            msg: "Author name can contain only letters and spaces.",
          },
          len: {
            args: [2, 200],
            msg: "Enter a valid Author Name!",
          },
        },
      },
    },
    {
      tableName: "authors",
      timestamps: true,
      createdAt: "createdAt",
      updatedAt: "updatedAt",
    }
  );

  (Author as any).associate = (models: any) => {
    Author.hasMany(models.Book, {
      foreignKey: "a_id",
      as: "books",
    });
  };

  return Author;
}