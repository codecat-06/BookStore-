import { Request, Response } from "express";
import { Customer } from "../models";

export const getAllCustomers = async (req: Request, res: Response) => {
  try {
    res.json(await Customer.findAll({ order: [["c_id", "DESC"]] }));
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getCustomerById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        error: "Invalid ID.",
      });
    }
    const customer = await Customer.findByPk(id);

    if (!customer) {
      return res.status(404).json({ error: "Customer not found." });
    }

    res.json(customer);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createCustomer = async (req: Request, res: Response) => {
  try {
    const {
      c_name,
      email,
      phone,
      c_status = "active",
    } = req.body;

    if (!c_name || !email || !phone) {
      return res.status(400).json({
        error: "Customer name, email, and phone are required.",
      });
    }

    const customer = await Customer.create({
      c_name,
      email,
      phone,
      c_status,
    });

    res.status(201).json({
      message: "Customer created successfully!",
      customer,
    });
  } catch (error: any) {
    res.status(500).json({
      error: error.message,
    });
  }
};

export const updateCustomer = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        error: "Invalid ID.",
      });
    }
    const customer = await Customer.findByPk(id);

    if (!customer) {
      return res.status(404).json({ error: "Customer not found." });
    }

    const c_name = req.body.c_name;

    if (!c_name) {
      return res.status(400).json({ error: "Customer name is required." });
    }

    await customer.update({ c_name });
    res.json({ message: "Customer updated successfully!" });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
