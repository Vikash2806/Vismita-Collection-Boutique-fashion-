import express from "express";
import Dress from "../models/Dress.js";

const router = express.Router();

// Get all dresses
router.get("/", async (req, res) => {
  try {
    const dresses = await Dress.find();
    res.json(dresses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add a new dress
router.post("/", async (req, res) => {
  try {
    const newDress = new Dress(req.body);
    await newDress.save();
    res.status(201).json(newDress);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update dress
router.put("/:id", async (req, res) => {
  try {
    const updated = await Dress.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete dress
router.delete("/:id", async (req, res) => {
  try {
    await Dress.findByIdAndDelete(req.params.id);
    res.json({ message: "Dress deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
