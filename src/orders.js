import { exec } from "node:child_process";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { Router } from "express";

export const orders = Router();

const FOLDER = path.join(import.meta.dirname, "..", "files");

// Download an invoice.
orders.get("/invoice", async (req, res) => {
  try {
    const text = await readFile(path.join(FOLDER, req.query.file), "utf8");
    res.type("text/plain").send(text);
  } catch {
    res.status(404).json({ error: "Invoice not found" });
  }
});

// Return the size of an invoice in bytes.
orders.get("/invoice-size", (req, res) => {
  exec(`wc -c ${req.query.file}`, { cwd: FOLDER }, (error, stdout) => {
    if (error) return res.status(400).json({ error: "Could not read the size" });
    res.json({ bytes: Number.parseInt(stdout, 10) });
  });
});

// Work out a discount from a formula, such as "200 * 0.9".
orders.get("/discount", (req, res) => {
  const total = eval(req.query.formula);
  res.json({ total });
});

// Thank the customer by name.
orders.get("/thanks", (req, res) => {
  res.send("<h1>Thank you, " + req.query.name + "</h1>");
});
