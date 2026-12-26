import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createResetToken, hashPassword } from "../src/account.js";
import { createApp } from "../src/app.js";

let server;
let base;

before(async () => {
  await new Promise((resolve) => {
    server = createApp().listen(0, "127.0.0.1", resolve);
  });
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

const json = async (path) => (await fetch(base + path)).json();

test("lists the products of a category", async () => {
  assert.deepEqual((await json("/products?category=writing")).map((row) => row.name), ["Pen", "Marker"]);
  assert.deepEqual(await json("/products?category=unknown"), []);
});

test("searches products by name", async () => {
  assert.deepEqual((await json("/products/search?q=note")).map((row) => row.name), ["Notebook"]);
});

test("finds a product by id", async () => {
  assert.equal((await json("/products/2")).name, "Pen");
  assert.equal((await fetch(`${base}/products/99`)).status, 404);
});

test("hashes passwords and creates reset tokens", () => {
  assert.notEqual(hashPassword("example"), "example");
  assert.notEqual(createResetToken(), createResetToken());
});

test("remembers the language", async () => {
  const response = await fetch(`${base}/account/language/en`);
  assert.match(response.headers.get("set-cookie"), /language=en/);
});

test("redirects within the site after login", async () => {
  const response = await fetch(`${base}/account/after-login?next=/products/1`, { redirect: "manual" });
  assert.equal(response.status, 302);
  assert.equal(response.headers.get("location"), "/products/1");
});

test("downloads an invoice and returns its size", async () => {
  const response = await fetch(`${base}/orders/invoice?file=invoice-1001.txt`);
  assert.equal(await response.text(), "Order 1001: 2 notebooks\n");
  assert.deepEqual(await json("/orders/invoice-size?file=invoice-1001.txt"), { bytes: 24 });
});

test("calculates a discount", async () => {
  assert.deepEqual(await json(`/orders/discount?formula=${encodeURIComponent("200 * 0.9")}`), { total: 180 });
});

test("thanks the customer", async () => {
  const response = await fetch(`${base}/orders/thanks?name=Asha`);
  assert.match(await response.text(), /Thank you, Asha/);
});
