const express = require("express");
const router = express.Router();
const Note = require("../models/Note");

// Add Note
router.post("/", async (req, res) => {
  const note = new Note({ text: req.body.text });
  await note.save();
  res.json(note);
});


// Update Note
router.put("/:id", async (req, res) => {
  const updated = await Note.findByIdAndUpdate(
    req.params.id,
    { text: req.body.text },
    { new: true }
  );
  res.json(updated);
});

// Get Notes
router.get("/", async (req, res) => {
  const notes = await Note.find().sort({ createdAt: -1 });
  res.json(notes);
});

// Delete Note
router.delete("/:id", async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
