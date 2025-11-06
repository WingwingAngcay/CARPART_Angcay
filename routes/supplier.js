const express = require("express");
const router = express.Router();

module.exports = (db) => {
  const Supplier = db.supplier; // Sequelize model

  // 🟢 CREATE a new supplier
  router.post("/", async (req, res) => {
    try {
      const { part_id, part_name, category_name, brand, price } = req.body;
      const newSupplier = await Supplier.create({
        part_id,
        part_name,
        category_name,
        brand,
        price,
      });
      res.status(201).json(newSupplier);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error creating supplier", error });
    }
  });

  // 🔵 READ all suppliers
  router.get("/", async (req, res) => {
    try {
      const suppliers = await Supplier.findAll();
      res.json(suppliers);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error retrieving suppliers", error });
    }
  });

  // 🟣 READ a single supplier by ID
  router.get("/:id", async (req, res) => {
    try {
      const supplier = await Supplier.findByPk(req.params.id);
      if (!supplier)
        return res.status(404).json({ message: "Supplier not found" });
      res.json(supplier);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error retrieving supplier", error });
    }
  });

  // 🟠 UPDATE a supplier
  router.put("/:id", async (req, res) => {
    try {
      const { part_name, category_name, brand, price } = req.body;
      const supplier = await Supplier.findByPk(req.params.id);
      if (!supplier)
        return res.status(404).json({ message: "Supplier not found" });

      await supplier.update({ part_name, category_name, brand, price });
      res.json({ message: "Supplier updated", supplier });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error updating supplier", error });
    }
  });

  // 🔴 DELETE a supplier
  router.delete("/:id", async (req, res) => {
    try {
      const supplier = await Supplier.findByPk(req.params.id);
      if (!supplier)
        return res.status(404).json({ message: "Supplier not found" });

      await supplier.destroy();
      res.json({ message: "Supplier deleted" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error deleting supplier", error });
    }
  });

  return router;
};

