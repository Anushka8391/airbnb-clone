const { test, before, after } = require("node:test");
const assert = require("node:assert");

// Placeholder values only; no database or third-party service is contacted.
const payload = Buffer.from(JSON.stringify({ u: "test" })).toString("base64url");
process.env.MAP_TOKEN = `pk.${payload}.test`;
process.env.SECRET = "test-only-session-secret";
process.env.ATLASDB_URL = "mongodb://127.0.0.1:1/test";

const mongoose = require("mongoose");
mongoose.connect = async () => {};

const app = require("../app");
const Listing = require("../models/listing.js");

let server;
let base;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

test("session cookie is HttpOnly and SameSite=Lax", async () => {
  const response = await fetch(`${base}/listings/new`, { redirect: "manual" });
  assert.strictEqual(response.status, 302);
  const cookie = response.headers.get("set-cookie");
  assert.match(cookie, /HttpOnly/);
  assert.match(cookie, /SameSite=Lax/);
});

test("lecture routes are gone", async () => {
  assert.strictEqual((await fetch(`${base}/register?name=x`)).status, 404);
});

test("search text is matched literally", async (t) => {
  const find = t.mock.method(Listing, "find", () => ({ populate: async () => [] }));
  const response = await fetch(`${base}/listings?location=${encodeURIComponent("(a+)+")}`);
  assert.strictEqual(response.status, 200);
  const [filter] = find.mock.calls[0].arguments;
  assert.strictEqual(filter.$or[0].location.source, "\\(a\\+\\)\\+");
});

test("internal errors are not shown to visitors", async (t) => {
  t.mock.method(console, "error", () => {});
  t.mock.method(Listing, "find", () => ({
    populate: async () => {
      throw new Error("db-host-secret-detail");
    },
  }));
  const response = await fetch(`${base}/listings`);
  assert.strictEqual(response.status, 500);
  assert.doesNotMatch(await response.text(), /db-host-secret-detail/);
});
