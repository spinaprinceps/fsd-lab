const { MongoClient } = require("mongodb");

const client = new MongoClient("YOUR_ATLAS_CONNECTION_STRING");

async function main() {
    await client.connect();

    const products = client.db("shop").collection("products");

    // Insert
    await products.insertOne({ name: "Pen", price: 10 });

    // Find
    console.log(await products.find().toArray());

    // Update
    await products.updateOne(
        { name: "Pen" },
        { $set: { price: 20 } }
    );

    console.log(await products.find().toArray());

    // Delete
    await products.deleteOne({ name: "Pen" });

    console.log(await products.find().toArray());

    await client.close();
}

main();