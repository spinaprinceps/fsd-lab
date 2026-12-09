const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("YOUR_ATLAS_CONNECTION_STRING", {
    dbName: "shop"
});

// Schema
const schema = new mongoose.Schema({
    name: String,
    price: Number
});

const Product = mongoose.model("Product", schema);

// GET products
app.get("/products", async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

// POST product
app.post("/products", async (req, res) => {
    const product = await Product.create(req.body);
    res.json(product);
});

app.listen(3000, () => {
    console.log("Server running");
});

