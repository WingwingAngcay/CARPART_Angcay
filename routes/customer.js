const express = require("express");
const router = express.Router();

module.exports = (db) => {
  const Customer = db.customer; // Sequelize model

  // 🟢 CREATE a new customer
  router.post("/", async (req, res) => {
    try {
      const { part_id, part_name, category_name, brand, price } = req.body;
      const newCustomer = await Customer.create({
        part_id,
        part_name,
        category_name,
        brand,
        price,
      });
      res.status(201).json(newCustomer);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error creating customer", error });
    }
  });

  // 🔵 READ all customers
  router.get("/", async (req, res) => {
    try {
      const customers = await Customer.findAll();
      res.json(customers);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error retrieving customers", error });
    }
  });

  // 🟣 READ a single customer by ID
  router.get("/:id", async (req, res) => {
    try {
      const customer = await Customer.findByPk(req.params.id);
      if (!customer)
        return res.status(404).json({ message: "Customer not found" });
      res.json(customer);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error retrieving customer", error });
    }
  });

  // 🟠 UPDATE a customer
  router.put("/:id", async (req, res) => {
    try {
      const { part_name, category_name, brand, price } = req.body;
      const customer = await Customer.findByPk(req.params.id);
      if (!customer)
        return res.status(404).json({ message: "Customer not found" });

      await customer.update({ part_name, category_name, brand, price });
      res.json({ message: "Customer updated", customer });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error updating customer", error });
    }
  });

  // 🔴 DELETE a customer
  router.delete("/:id", async (req, res) => {
    try {
      const customer = await Customer.findByPk(req.params.id);
      if (!customer)
        return res.status(404).json({ message: "Customer not found" });

      await customer.destroy();
      res.json({ message: "Customer deleted" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error deleting customer", error });
    }
  });

  return router;
};
