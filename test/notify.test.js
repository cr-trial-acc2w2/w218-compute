const assert = require("assert");
const Module = require("module");

// Capture the handler without requiring an Express installation for this fixture.
let notify;
const originalRequire = Module.prototype.require;
try {
  Module.prototype.require = function (id) {
    if (id === "express") {
      return { Router: () => ({ post: (path, handler) => {
        assert.strictEqual(path, "/api/notify");
        notify = handler;
      } }) };
    }
    return originalRequire.apply(this, arguments);
  };
  require("../routes/echo");
} finally {
  Module.prototype.require = originalRequire;
}

function post(expression) {
  const response = {
    statusCode: 200,
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; }
  };
  notify({ body: { expression } }, response);
  return response;
}

const accepted = post('"accepted"'.padEnd(200));
assert.strictEqual(accepted.statusCode, 200);
assert.deepStrictEqual(accepted.body, { banner: "accepted" });

const nonString = post(42);
assert.strictEqual(nonString.statusCode, 200);
assert.deepStrictEqual(nonString.body, { banner: 42 });

// If evaluated, this expression throws instead of returning a response.
const rejected = post('throw new Error("evaluated")'.padEnd(201));
assert.strictEqual(rejected.statusCode, 400);
assert.deepStrictEqual(rejected.body, { error: "Expression must be 200 characters or fewer" });
console.log("notify expression length tests passed");
