const express = require("express");
const router = express.Router();
const schemes = require("../data/schemes");

/**
 * GET /api/schemes
 * Query params: category, income, gender, state
 * Returns filtered list of schemes
 */
router.get("/", (req, res) => {
  const { category, income, gender, state } = req.query;

  let result = schemes.filter((s) => {
    const catMatch = !category || s.tag === category;
    const incomeMatch = !income || s.eligibility.income.includes(income);
    const genderMatch =
      !gender || s.eligibility.gender.includes(gender) || s.eligibility.gender.includes("any");
    const stateMatch = !state || s.states === "all" || s.states === state;
    return catMatch && incomeMatch && genderMatch && stateMatch;
  });

  res.json({
    success: true,
    count: result.length,
    data: result,
  });
});

/**
 * GET /api/schemes/:id
 * Returns a single scheme by ID
 */
router.get("/:id", (req, res) => {
  const scheme = schemes.find((s) => s.id === parseInt(req.params.id));
  if (!scheme) {
    return res.status(404).json({ success: false, message: "Scheme not found" });
  }
  res.json({ success: true, data: scheme });
});

/**
 * GET /api/schemes/categories/list
 * Returns all unique categories
 */
router.get("/categories/list", (req, res) => {
  const categories = [...new Set(schemes.map((s) => s.tag))];
  res.json({ success: true, data: categories });
});

module.exports = router;
