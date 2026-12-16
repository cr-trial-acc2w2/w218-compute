const { DatabaseSync } = require("node:sqlite");

const db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE orders (id INTEGER PRIMARY KEY, customer TEXT, total REAL)");
db.exec("INSERT INTO orders (customer, total) VALUES ('acme', 120.5)");

// Looks up an order for a customer name taken straight from the request.
function findOrders(customer) {
  const sql = "SELECT id, customer, total FROM orders WHERE customer = '" + customer + "'";
  return db.prepare(sql).all();
}

module.exports = { findOrders };
