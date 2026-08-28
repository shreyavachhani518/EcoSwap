const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({

    itemName: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    condition: {
        type: String,
        required: true
    },

    owner: {
        type: String,
        required: true
    },

    exchangeFor: {
        type: String,
        required: true
    },

    status: {
        type: String,
        default: "Available"
    }

}, { timestamps: true });

module.exports = mongoose.model("Item", itemSchema);