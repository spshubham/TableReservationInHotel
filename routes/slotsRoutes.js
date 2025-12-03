const express = require("express");
const router = express.Router();
const {
  getSlots
} = require("../controller/slotsController");

router.get("/", getSlots);          // Create
// router.get("/", getAllProducts);          // Read All
// router.get("/:id", getProductById);       // Read One
// router.put("/:id", updateProduct);        // Update
// router.delete("/:id", deleteProduct);     // Delete

module.exports = router;
