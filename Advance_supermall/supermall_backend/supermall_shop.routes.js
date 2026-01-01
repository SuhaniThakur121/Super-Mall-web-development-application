const express = require("express");
const router = express.Router();
const Shop = require("../models/superMallShop.model");

// Get all shops
router.get("/", async (req, res) => {
  const shops = await Shop.find();
  res.json(shops);
});

// Add a new shop
router.post("/", async (req, res) => {
  const shop = new Shop(req.body);
  await shop.save();
  res.json(shop);
});

module.exports = router;
