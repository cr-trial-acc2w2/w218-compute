// Trivial smoke test for the fixture repo.
const assert = require("assert");
const config = require("../config/app-config");
assert(config.FAKE_CREDENTIAL.apiKey.startsWith("FAKE-"), "fake credential constant present");
console.log("config smoke test passed");
