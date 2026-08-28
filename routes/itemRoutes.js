const express = require("express");
const router = express.Router();

const Item = require("../models/item");

// Add Item
router.post("/", async (req, res) => {

    try {

        const item = new Item(req.body);

        await item.save();

        res.status(201).json(item);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

});

// Get All Items
router.get("/", async (req, res) => {

    try {

        const items = await Item.find();

        res.json(items);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

});

// Update Item
router.put("/:id", async (req, res) => {

    try {

       const item = await Item.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
        returnDocument: "after"
    }
);

        res.json(item);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

});

// Delete Item
router.delete("/:id", async (req, res) => {

    try {

        await Item.findByIdAndDelete(req.params.id);

        res.json({

            message: "Item Deleted Successfully"

        });

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

});

module.exports = router;