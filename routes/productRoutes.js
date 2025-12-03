const express = require("express");
const router = express.Router();
const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controller/productController");

router.post("/", createProduct);          // Create
router.get("/", getAllProducts);          // Read All
router.get("/:id", getProductById);       // Read One
router.put("/:id", updateProduct);        // Update
router.delete("/:id", deleteProduct);     // Delete

module.exports = router;
