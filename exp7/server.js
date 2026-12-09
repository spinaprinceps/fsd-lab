const express = require("express");
const app = express();

app.use(express.json());

// Middleware
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

let products = [
    { id: 1, name: "Pen", price: 10 },
    { id: 2, name: "Book", price: 50 }
];

// Root
app.get("/", (req, res) => {
    res.send("Hello, Express!");
});

// Get all products
app.get("/products", (req, res) => {
    res.json(products);
});

// Add product
app.post("/products", (req, res) => {
    products.push(req.body);
    res.json(products);
});

// Get specific product
app.get("/products/:id", (req, res) => {
    let p = products.find(p => p.id == req.params.id);
    res.json(p);
});

// Update product
app.put("/products/:id", (req, res) => {
    let p = products.find(p => p.id == req.params.id);
    if (!p) return res.sendStatus(404);
    Object.assign(p, req.body);
    res.json(p);
});

// Delete product
app.delete("/products/:id", (req, res) => {
    products = products.filter(p => p.id != req.params.id);
    res.json(products);
});

app.listen(3000, () => {
    console.log("Server running");
}); 


// $api = 'http://localhost:3000'

//# Check the server. Expect "Hello, Express!"
//Invoke-RestMethod "$api/"

//# List products. Expect Pen and Book on a fresh start.
//Invoke-RestMethod "$api/products"

//# Add a Pencil. Expect the full list to include it.
//Invoke-RestMethod "$api/products" -Method Post -ContentType 'application/json' -Body '{"id":3,"name":"Pencil","price":15}'

//# Fetch the Pencil. Expect price 15.
//Invoke-RestMethod "$api/products/3"

//# Update the Pencil. Expect price 20.
//Invoke-RestMethod "$api/products/3" -Method Put -ContentType 'application/json' -Body '{"price":20}'

//# Delete the Pencil. Expect the remaining list to contain Pen and Book.
//Invoke-RestMethod "$api/products/3" -Method Delete