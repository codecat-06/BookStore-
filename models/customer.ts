import { DataTypes, Sequelize } from "sequelize";

export default function createCustomerModel(
  sequelize: Sequelize,
  types: typeof DataTypes
) {
  const Customer = sequelize.define(
    "Customer",
    {
      c_id: {
        type: types.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },

      c_name: {
        type: types.STRING(200),
        allowNull: false,
        validate: {
          notEmpty: {
            msg: "Customer name is required.",
          },
          is: {
            args: /^[A-Za-z\s]+$/i,
            msg: "Customer name can contain only letters and spaces.",
          },
          len: {
            args: [2, 200],
            msg: "Enter a valid Customer Name!",
          },
        },
      },

      email: {
        type: types.STRING(255),
        allowNull: false,
        unique: {
          name: "uq_customers_email",
          msg: "This email is already registered.",
        },
        validate: {
          isEmail: {
            msg: "Enter a valid email address.",
          },
          notEmpty: {
            msg: "Email is required.",
          },
        },
      },

      phone: {
        type: types.STRING(20),
        allowNull: false,
        unique: {
          name: "uq_customers_phone",
          msg: "This phone number is already registered.",
        },
        validate: {
          notEmpty: {
            msg: "Phone number is required.",
          },
          is: {
            args: /^[0-9+\-\s()]+$/i,
            msg: "Enter a valid phone number.",
          },
        },
      },

      c_status: {
        type: types.ENUM("active", "disabled"),
        allowNull: false,
        defaultValue: "active",
      },
    },
    {
      tableName: "customers",
      timestamps: false,
    }
  );

  (Customer as any).associate = (models: any) => {
    Customer.hasMany(models.Order, {
      foreignKey: "c_id",
      as: "orders",
    });
  };

  return Customer;
}