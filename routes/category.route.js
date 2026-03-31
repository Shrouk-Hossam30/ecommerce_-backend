const express = require("express");
const router = express.Router();
const {
  getCategories, getCategory, createCategory, updateCategory, deleteCategory
} = require("../controllers/categoryController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

router.get("/", getCategories);
router.get("/:id", getCategory);
router.post("/", auth, role("admin"), createCategory);
router.put("/:id", auth, role("admin"), updateCategory);
router.delete("/:id", auth, role("admin"), deleteCategory);

module.exports = router;