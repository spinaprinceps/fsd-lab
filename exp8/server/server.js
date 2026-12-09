const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017", {
    dbName: "shop"
});

const schema = new mongoose.Schema({
    name: String,
    price: Number
});

const Product = mongoose.model("Product", schema);

// Find all
app.get("/products", async (req, res) => {
    res.json(await Product.find());
});

// Insert
app.post("/products", async (req, res) => {
    res.json(await Product.create(req.body));
});

// Update
app.put("/products/:id", async (req, res) => {
    res.json(await Product.findByIdAndUpdate(
        req.params.id, req.body
    ));
});

// Delete
app.delete("/products/:id", async (req, res) => {
    res.json(await Product.findByIdAndDelete(req.params.id));
});

app.listen(3000, () => {
    console.log("Server running");
});