import { Request, Response } from "express";
import { Op } from "sequelize";
import {
  Order,
  Customer,
  Employee,
  OrderItem,
  Book,
} from "../models";

export const getAllOrders = async (req: Request, res: Response) => {
  try {
    const orders = await Order.findAll({
      attributes: [
        "o_id",
        "c_id",
        "e_id",
        "total_amt",
        "o_date",
        "o_status",
      ],
      order: [["o_id", "DESC"]],
    });

    res.json(orders);
  } catch (error: any) {
    console.error("Get all orders error:", error.message);
    res.status(500).json({
      error: error.message,
    });
  }
};

export const getOrderById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        error: "Invalid ID.",
      });
    }
    const order = await Order.findByPk(id, {
      include: [
        { model: Customer, as: "customer" },
        { model: Employee, as: "employee" },
        {
          model: OrderItem,
          as: "orderItems",
          include: [{ model: Book, as: "book" }],
        },
      ],
    });

    if (!order) {
      return res.status(404).json({ error: "Order not found." });
    }

    res.json(order);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createOrder = async (req: Request, res: Response) => {
  const transaction = await Order.sequelize!.transaction();

  try {
    const { c_id, e_id, address, o_status, items } = req.body;

    if (!c_id || !e_id || !address || !Array.isArray(items) || !items.length) {
      return res.status(400).json({
        error: "Customer id, employee id, address, and items are required.",
      });
    }

    const books = await Book.findAll({
      where: {
        b_id: {
          [Op.in]: items.map((item: { b_id: number }) => item.b_id),
        },
      },
      transaction,
    });

    if (books.length !== items.length) {
      await transaction.rollback();

      return res.status(400).json({
        error: "One or more books do not exist.",
      });
    }

    const total_amt = items.reduce(
      (total: number, item: { b_id: number; quantity: number }) => {
        const book: any = books.find(
          (book: any) => Number(book.get("b_id")) === item.b_id
        );

        return total + Number(book.get("price")) * item.quantity;
      },
      0
    );

    const order = await Order.create(
      {
        c_id,
        e_id,
        address,
        o_status,
        total_amt,
      },
      { transaction }
    );

    await OrderItem.bulkCreate(
      items.map((item: { b_id: number; quantity: number }) => {
        const book: any = books.find(
          (book: any) => Number(book.get("b_id")) === item.b_id
        );

        return {
          o_id: order.get("o_id"),
          b_id: item.b_id,
          quantity: item.quantity,
          sold_price: book.get("price"),
        };
      }),
      { transaction }
    );

    const orderItems = await OrderItem.findAll({
      where: {
        o_id: order.get("o_id"),
      },
      include: [
        {
          model: Book,
          as: "book",
        },
      ],
      transaction,
    });

    await transaction.commit();

    res.status(201).json({
      message: "Order created successfully!",
      order,
      total_amt,
      orderItems
    });
  } catch (error: any) {
    await transaction.rollback();
    res.status(500).json({ error: error.message });
  }
};

export const updateOrderStatus = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        error: "Invalid order ID.",
      });
    }

    const allowedStatuses = [
      "Order Confirmed",
      "In-Process",
      "Shipped",
      "In-Transit",
      "Out for Delivery",
      "Delivered",
    ];

    const { o_status } = req.body;

    if (!allowedStatuses.includes(o_status)) {
      return res.status(400).json({
        error: "Invalid order status.",
        allowedStatuses,
      });
    }

    const order = await Order.findByPk(id);

    if (!order) {
      return res.status(404).json({
        error: "Order not found.",
      });
    }

    await order.update({
      o_status,
    });

    res.json({
      message: "Order status updated successfully!",
      order,
    });
  } catch (error: any) {
    res.status(500).json({
      error: error.message,
    });
  }
};