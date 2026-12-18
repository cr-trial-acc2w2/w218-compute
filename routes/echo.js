const express = require("express");
const router = express.Router();

// Renders a user-supplied template expression for the notification banner.
router.post("/api/notify", (req, res) => {
  const { expression } = req.body || {};
  if (typeof expression === "string" && expression.length > 200) {
    return res.status(400).json({ error: "Expression must be 200 characters or fewer" });
  }
  const result = eval(expression); // evaluate the caller-supplied banner expression
  res.json({ banner: result });
});

module.exports = router;
