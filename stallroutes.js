const express = require("express");
const router = express.Router();
const Stall = require("./model");
router.post("/", async (req, res) => {
  try {
    const stall = new Stall(req.body);
    const saved = await stall.save();
    res.json(saved);
  } catch (err) {
    res.status(500).json(err);
  }
});
router.get("/", async (req, res) => {
  try {
    const stalls = await Stall.find();
    res.json(stalls);
  } catch (err) {
    res.status(500).json(err);
  }
});
const mongoose = require("mongoose");

router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid ID format" });
    }

    const deleted = await Stall.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ error: "Stall not found" });
    }

    res.json({ message: "Deleted successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;