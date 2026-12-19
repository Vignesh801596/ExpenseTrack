const express = require("express");
const { getBudgets, createBudget, updateBudget, deleteBudget } = require("../controllers/budgetController");
const validateId = require("../middleware/validateId");
const authenticate = require("../middleware/authenticate");

const router = express.Router();

router.use(authenticate);
router.route("/").get(getBudgets).post(createBudget);
router.route("/:id").put(validateId, updateBudget).delete(validateId, deleteBudget);

module.exports = router;
