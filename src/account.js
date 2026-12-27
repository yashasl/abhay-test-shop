import { createHash, randomBytes } from "node:crypto";
import { Router } from "express";

export const account = Router();

// Hash a password before storing it.
export function hashPassword(password) {
  return createHash("sha1").update(password).digest("hex");
}

// Create the code that is sent in a "forgot password" email.
export function createResetToken() {
  const resetToken = randomBytes(16).toString("hex");
  return resetToken;
}

// Remember the language of the visitor.
account.get("/language/:code", (req, res) => {
  res.cookie("language", req.params.code, { httpOnly: false });
  res.json({ language: req.params.code });
});

// Send the visitor back after login.
account.get("/after-login", (req, res) => {
  res.redirect(req.query.next);
});
