const express = require("express");
const { getAllProducts } = require("../controllers/product.controller");

const router = express.Router();

// This is the public "Open Door"
// It allows anyone (like your website users) to see the products
router.get("/", getAllProducts);

module.exports = router;