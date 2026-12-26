import { Router } from "express";
import { db } from "./db.js";

export const products = Router();

// List the products of one category.
products.get("/", (req, res) => {
  const sql = `SELECT id, name, price FROM products WHERE category = '${req.query.category}' ORDER BY id`;
  const rows = db.prepare(sql).all();
  res.json(rows);
});

// Find products by a part of their name.
products.get("/search", (req, res) => {
  const pattern = new RegExp(req.query.q, "i");
  const rows = db.prepare("SELECT id, name, price FROM products ORDER BY id").all();
  res.json(rows.filter((row) => pattern.test(row.name)));
});

products.get("/:id", (req, res) => {
  const row = db.prepare("SELECT id, name, price FROM products WHERE id = ?").get(req.params.id);
  if (!row) return res.status(404).json({ error: "Product not found" });
  res.json(row);
});
