import { Request, Response } from "express";
import { Employee } from "../models";

export const getAllEmployees = async (req: Request, res: Response) => {
  try {
    res.json(await Employee.findAll({ order: [["e_id", "DESC"]] }));
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getEmployeeById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        error: "Invalid ID.",
      });
    }
    const employee = await Employee.findByPk(id);

    if (!employee) {
      return res.status(404).json({ error: "Employee not found." });
    }

    res.json(employee);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createEmployee = async (req: Request, res: Response) => {
  try {
    const e_name = req.body.e_name;
    const e_status = req.body.e_status || "active";

    if (!e_name) {
      return res.status(400).json({ error: "Employee name is required." });
    }

    if (!["active", "disabled"].includes(e_status)) {
      return res.status(400).json({
        error: "Employee status must be active or disabled.",
      });
    }

    res.status(201).json(await Employee.create({ e_name, e_status }));
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateEmployee = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        error: "Invalid ID.",
      });
    }
    const employee = await Employee.findByPk(id);

    if (!employee) {
      return res.status(404).json({ error: "Employee not found." });
    }

    const e_name = req.body.e_name;
    const e_status = req.body.e_status;

    if (!e_name) {
      return res.status(400).json({ error: "Employee name is required." });
    }

    if (!["active", "disabled"].includes(e_status)) {
      return res.status(400).json({
        error: "Employee status must be active or disabled",
      });
    }

    await employee.update({ e_name, e_status });
    res.json({ message: "Employee updated successfully!" });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
