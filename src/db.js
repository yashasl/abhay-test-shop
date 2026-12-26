import { DatabaseSync } from "node:sqlite";

export const db = new DatabaseSync(":memory:");

db.exec(`
  CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, category TEXT, price INTEGER);
  INSERT INTO products (name, category, price) VALUES
    ('Notebook', 'paper', 80),
    ('Pen', 'writing', 20),
    ('Marker', 'writing', 45);
`);
