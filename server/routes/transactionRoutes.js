const express = require("express");
const {
  getTransactions,
  getTransactionById,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} = require("../controllers/transactionController");
const validateId = require("../middleware/validateId");
const authenticate = require("../middleware/authenticate");

const router = express.Router();

router.use(authenticate);
router.route("/").get(getTransactions).post(createTransaction);
router
  .route("/:id")
  .get(validateId, getTransactionById)
  .put(validateId, updateTransaction)
  .delete(validateId, deleteTransaction);

module.exports = router;
