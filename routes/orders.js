const express = require("express");
const {
  createOrder,
  getAllOrders,
  updateOrderStatus,
  getCancelledOrders,
} = require("../controller/orders");

const authGuard = require("../middleware/authGuard");
const { requireRoles } = require("../middleware/roleGuard");

const router = express.Router();

router.post("/", authGuard, createOrder);
router.get("/", authGuard, requireRoles(10), getAllOrders);
router.get("/cancelled", authGuard, requireRoles(10), getCancelledOrders);
router.put("/:order_id/status", authGuard, requireRoles(10), updateOrderStatus);

module.exports = router;
