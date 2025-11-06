const express = require("express");
const router = express.Router();

module.exports = (db) => {
  const Carpart = db.carpart; // your Sequelize model

  // 🟢 CREATE a new car part
  router.post("/", async (req, res) => {
    try {
      const { part_id, part_name, category_name, brand, price } = req.body;
      const newPart = await Carpart.create({
        part_id,
        part_name,
        category_name,
        brand,
        price,
      });
      res.status(201).json(newPart);
    } catch (error) {
      res.status(500).json({ message: "Error creating car part", error });
    }
  });

  // 🔵 READ all car parts
  router.get("/", async (req, res) => {
    try {
      const parts = await Carpart.findAll();
      res.json(parts);
    } catch (error) {
      res.status(500).json({ message: "Error retrieving car parts", error });
    }
  });

  // 🟣 READ a single car part by ID
  router.get("/:id", async (req, res) => {
    try {
      const part = await Carpart.findByPk(req.params.id);
      if (!part) return res.status(404).json({ message: "Car part not found" });
      res.json(part);
    } catch (error) {
      res.status(500).json({ message: "Error retrieving car part", error });
    }
  });

  // 🟠 UPDATE a car part
  router.put("/:id", async (req, res) => {
    try {
      const { part_name, category_name, brand, price } = req.body;
      const part = await Carpart.findByPk(req.params.id);
      if (!part) return res.status(404).json({ message: "Car part not found" });

      await part.update({ part_name, category_name, brand, price });
      res.json({ message: "Car part updated", part });
    } catch (error) {
      res.status(500).json({ message: "Error updating car part", error });
    }
  });

  // 🔴 DELETE a car part
  router.delete("/:id", async (req, res) => {
    try {
      const part = await Carpart.findByPk(req.params.id);
      if (!part) return res.status(404).json({ message: "Car part not found" });

      await part.destroy();
      res.json({ message: "Car part deleted" });
    } catch (error) {
      res.status(500).json({ message: "Error deleting car part", error });
    }
  });

  return router;
};

