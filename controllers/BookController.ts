import { Request, Response } from "express";
import { Book, Author } from "../models";

export const getAllBooks = async (req: Request, res: Response) => {
  try {
    const books = await Book.findAll({
      include: [{ model: Author, as: "author" }],
      order: [["b_id", "DESC"]],
    });

    res.json(books);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getBookById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        error: "Invalid ID.",
      });
    }
    const book = await Book.findByPk(id, {
      include: [{ model: Author, as: "author" }],
    });

    if (!book) {
      return res.status(404).json({ error: "Book not found." });
    }

    res.json(book);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createBook = async (req: Request, res: Response) => {
  try {
    const { a_id, published_date, price } = req.body;
    const title = req.body.title;

    if (!title || !a_id || price === undefined) {
      return res.status(400).json({
        error: "title, author id, and price are required.",
      });
    }

    const book = await Book.create({
      title,
      a_id,
      published_date: published_date || null,
      price,
    });

    res.status(201).json(book);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateBook = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        error: "Invalid ID.",
      });
    }
    const book = await Book.findByPk(id);

    if (!book) {
      return res.status(404).json({ error: "Book not found." });
    }

    const { a_id, published_date, price } = req.body;
    const title = req.body.title;

    if (!title || !a_id || price === undefined) {
      return res.status(400).json({
        error: "title, author id, and price are required.",
      });
    }

    await book.update({
      title,
      a_id,
      published_date: published_date || null,
      price,
    });

    res.json({ message: "Book updated successfully!" });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteBook = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        error: "Invalid ID.",
      });
    }
    const book = await Book.findByPk(id);

    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }

    await book.destroy();
    res.json({ message: "Book deleted successfully!" });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};