import { Request, Response } from "express";
import { OrderItem, Book } from "../models";

export const getOrderItemsByOrderId = async (req: Request, res: Response) => {
  try {
    const o_id = Number(req.params.o_id);

    if (!Number.isInteger(o_id) || o_id < 1) {
      return res.status(400).json({
        error: "Invalid order ID.",
      });
    }

    const orderItems = await OrderItem.findAll({
      where: {
        o_id,
      },
      include: [
        {
          model: Book,
          as: "book",
        },
      ],
    });
    res.json(orderItems);
  } catch (error: any) {
    res.status(500).json({
      error: error.message,
    });
  }
};