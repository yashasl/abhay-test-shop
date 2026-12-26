import express from "express";
import { account } from "./account.js";
import { orders } from "./orders.js";
import { products } from "./products.js";

export function createApp() {
  const app = express();
  app.use("/products", products);
  app.use("/account", account);
  app.use("/orders", orders);
  return app;
}
