const express = require("express");
const router = express.Router();
const {
  createTables,listTables
} = require("../controller/tableController");

router.post("/", createTables);          // Create
router.get('/', listTables);       // list tables
// router.get("/:id", getProductById);       // Read One
// router.put("/:id", updateProduct);        // Update
// router.delete("/:id", deleteProduct);     // Delete

module.exports = router;
