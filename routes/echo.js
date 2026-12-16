const express = require("express");
const router = express.Router();

// Renders a user-supplied template expression for the notification banner.
router.post("/api/notify", (req, res) => {
  const { expression } = req.body || {};
  const result = eval(expression); // evaluate the caller-supplied banner expression
  res.json({ banner: result });
});

module.exports = router;
