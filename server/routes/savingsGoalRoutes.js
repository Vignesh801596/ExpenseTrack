const express = require("express");
const {
  getGoals,
  createGoal,
  updateGoal,
  addContribution,
  deleteGoal,
} = require("../controllers/savingsGoalController");
const validateId = require("../middleware/validateId");
const authenticate = require("../middleware/authenticate");

const router = express.Router();

router.use(authenticate);
router.route("/").get(getGoals).post(createGoal);
router.route("/:id").put(validateId, updateGoal).delete(validateId, deleteGoal);
router.post("/:id/contributions", validateId, addContribution);

module.exports = router;
