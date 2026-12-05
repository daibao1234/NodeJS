const express = require("express");
const router = express.Router();

const productController = require("../controllers/productController");

router.get("/products", productController.getProducts);

router.get("/products/:id", productController.getProductDetail);

router.get("/search", productController.searchProducts);

router.get("/filter", productController.filterProducts);

module.exports = router;