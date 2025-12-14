const { pool } = require("../db");


async function createOrder(req, res) {
  try {
    const userId = req.user.id;
    const { total_price } = req.body;

    const result = await pool.query(
      `
      INSERT INTO orders (user_id, total_price)
      VALUES ($1, $2)
      RETURNING *
      `,
      [userId, total_price]
    );

    console.log("[ORDER CREATED]", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("ORDER ERROR:", err);
    res.status(500).json({ message: "Order creation failed" });
  }
}



async function getAllOrders(req, res) {
  try {
    const result = await pool.query(
      `
      SELECT o.*, u.username, u.email
      FROM orders o
      JOIN users u ON o.user_id = u.id
      ORDER BY o.order_date DESC
      `
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "Cannot fetch orders" });
  }
}


async function updateOrderStatus(req, res) {
  try {
    const { order_id } = req.params;
    const { status } = req.body;

    const result = await pool.query(
      `
      UPDATE orders
      SET order_status = $1
      WHERE order_id = $2
      RETURNING *
      `,
      [status, order_id]
    );

    console.log(`[ORDER] ${order_id} status changed to ${status}`);

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Status update failed" });
  }
}


async function getCancelledOrders(req, res) {
  try {
    const result = await pool.query(
      `
      SELECT * FROM orders
      WHERE order_status IN ('cancelled', 'pending')
      `
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "Cannot fetch cancelled orders" });
  }
}

module.exports = {
  createOrder,
  getAllOrders,
  updateOrderStatus,
  getCancelledOrders,
};
