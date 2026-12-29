import { DataTypes, Sequelize } from "sequelize";

export default function createEmployeeModel(
  sequelize: Sequelize,
  types: typeof DataTypes
) {
  const Employee = sequelize.define(
    "Employee",
    {
      e_id: {
        type: types.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      e_name: {
        type: types.STRING(200),
        allowNull: false,
        validate: {
          notEmpty: {
            msg: "Employee name is required.",
          },
          is: {
            args: /^[A-Za-z\s]+$/i,
            msg: "Employee name can contain only letters and spaces.",
          },
          len: {
            args: [2, 200],
            msg: "Enter a valid Employee Name!",
          },
        },
      },
      e_status: {
        type: types.ENUM("active", "disabled"),
        allowNull: false,
        defaultValue: "active",
      },
    },
    {
      tableName: "employees",
      timestamps: false,
    }
  );

  (Employee as any).associate = (models: any) => {
    Employee.hasMany(models.Order, {
      foreignKey: "e_id",
      as: "orders",
    });
  };

  return Employee;
}