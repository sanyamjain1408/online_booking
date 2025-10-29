const express = require("express");
const Contact = require("../models/contactModel");  // make sure file name sahi ho

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, number, message } = req.body;

    const newContact = new Contact({
      name,
      email,
      number,
      message,
    });

    await newContact.save();
    res.status(201).json({ message: "Contact saved successfully!" });
  } catch (error) {
    console.error("Error saving contact:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

module.exports = router;
