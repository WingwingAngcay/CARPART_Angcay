const express = require("express");
const router = express.Router();

module.exports = (db) => {
  const Order = db.order; // Sequelize model

  // 🟢 CREATE a new order
  router.post("/", async (req, res) => {
    try {
      const { part_id, part_name, category_name, brand, price } = req.body;
      const newOrder = await Order.create({
        part_id,
        part_name,
        category_name,
        brand,
        price,
      });
      res.status(201).json(newOrder);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error creating order", error });
    }
  });

  // 🔵 READ all orders
  router.get("/", async (req, res) => {
    try {
      const orders = await Order.findAll();
      res.json(orders);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error retrieving orders", error });
    }
  });

  // 🟣 READ a single order by ID
  router.get("/:id", async (req, res) => {
    try {
      const order = await Order.findByPk(req.params.id);
      if (!order)
        return res.status(404).json({ message: "Order not found" });
      res.json(order);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error retrieving order", error });
    }
  });

  // 🟠 UPDATE an order
  router.put("/:id", async (req, res) => {
    try {
      const { part_name, category_name, brand, price } = req.body;
      const order = await Order.findByPk(req.params.id);
      if (!order)
        return res.status(404).json({ message: "Order not found" });

      await order.update({ part_name, category_name, brand, price });
      res.json({ message: "Order updated", order });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error updating order", error });
    }
  });

  // 🔴 DELETE an order
  router.delete("/:id", async (req, res) => {
    try {
      const order = await Order.findByPk(req.params.id);
      if (!order)
        return res.status(404).json({ message: "Order not found" });

      await order.destroy();
      res.json({ message: "Order deleted" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error deleting order", error });
    }
  });

  return router;
};

