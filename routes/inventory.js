const express = require("express");
const router = express.Router();

module.exports = (db) => {
  const Inventory = db.inventory; // Sequelize model

  // 🟢 CREATE a new inventory item
  router.post("/", async (req, res) => {
    try {
      const { part_id, part_name, category_name, brand, price } = req.body;
      const newItem = await Inventory.create({
        part_id,
        part_name,
        category_name,
        brand,
        price,
      });
      res.status(201).json(newItem);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error creating inventory item", error });
    }
  });

  // 🔵 READ all inventory items
  router.get("/", async (req, res) => {
    try {
      const items = await Inventory.findAll();
      res.json(items);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error retrieving inventory", error });
    }
  });

  // 🟣 READ a single inventory item by ID
  router.get("/:id", async (req, res) => {
    try {
      const item = await Inventory.findByPk(req.params.id);
      if (!item)
        return res.status(404).json({ message: "Inventory item not found" });
      res.json(item);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error retrieving inventory item", error });
    }
  });

  // 🟠 UPDATE an inventory item
  router.put("/:id", async (req, res) => {
    try {
      const { part_name, category_name, brand, price } = req.body;
      const item = await Inventory.findByPk(req.params.id);
      if (!item)
        return res.status(404).json({ message: "Inventory item not found" });

      await item.update({ part_name, category_name, brand, price });
      res.json({ message: "Inventory item updated", item });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error updating inventory item", error });
    }
  });

  // 🔴 DELETE an inventory item
  router.delete("/:id", async (req, res) => {
    try {
      const item = await Inventory.findByPk(req.params.id);
      if (!item)
        return res.status(404).json({ message: "Inventory item not found" });

      await item.destroy();
      res.json({ message: "Inventory item deleted" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error deleting inventory item", error });
    }
  });

  return router;
};

