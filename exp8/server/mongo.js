const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";

async function main() {
    const client = new MongoClient(uri);

    try {
        await client.connect();

        const products = client.db("shop").collection("products");

        // Insert
        const { insertedId } = await products.insertOne({ name: "Pen", price: 10 });

        // Find
        console.log(await products.find().toArray());

        // Update
        await products.updateOne(
            { _id: insertedId },
            { $set: { price: 20 } }
        );

        console.log(await products.find().toArray());

        // Delete
        await products.deleteOne({ _id: insertedId });

        console.log(await products.find().toArray());
    } finally {
        await client.close();
    }
}

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
