import { Request, Response } from "express";
import { Author } from "../models";

export const getAllAuthors = async (req: Request, res: Response) => {
  try {
    res.json(await Author.findAll({ order: [["a_id", "DESC"]] }));
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getAuthorById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        error: "Invalid ID.",
      });
    }
    const author = await Author.findByPk(id);

    if (!author) {
      return res.status(404).json({ error: "Author not found." });
    }

    res.json(author);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createAuthor = async (req: Request, res: Response) => {
  try {
    const a_name = req.body.a_name;

    if (!a_name) {
      return res.status(400).json({ error: "Author name is required." });
    }

    res.status(201).json(await Author.create({ a_name }));
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateAuthor = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        error: "Invalid ID",
      });
    }
    const author = await Author.findByPk(id);

    if (!author) {
      return res.status(404).json({ error: "Author not found." });
    }

    const a_name = req.body.a_name;

    if (!a_name) {
      return res.status(400).json({ error: "Author name is required." });
    }

    await author.update({ a_name });
    res.json({ message: "Author updated successfully!" });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteAuthor = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        error: "Invalid ID.",
      });
    }
    const author = await Author.findByPk(id);

    if (!author) {
      return res.status(404).json({ error: "Author not found." });
    }

    await author.destroy();
    res.json({ message: "Author deleted successfully!" });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};