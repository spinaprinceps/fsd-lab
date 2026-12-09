import { useEffect, useState } from "react";

const url = "http://localhost:3000/products";

async function request(method = "GET", path = "", data) {
  const res = await fetch(url + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}

export default function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    request().then(setProducts).catch(err => setError(err.message));
  }, []);

  async function change(method, path, data) {
    try {
      setError("");
      const product = await request(method, path, data);
      if (!product) throw new Error("Product not found.");
      setProducts(await request());
    } catch (err) {
      setError(err.message);
    }
  }

  function add(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.name.value.trim();
    if (!name) return setError("Enter a name.");
    change("POST", "", { name, price: form.elements.price.valueAsNumber });
    form.reset();
  }

  function edit(product) {
    const name = prompt("Name", product.name)?.trim();
    if (!name) return;
    const price = prompt("Price", product.price)?.trim();
    if (!price || !Number.isFinite(Number(price)) || Number(price) < 0) return;
    change("PUT", "/" + product._id, { name, price: Number(price) });
  }

  return (
    <main>
      <h1>Products</h1>
      <form onSubmit={add}>
        <input name="name" aria-label="Name" placeholder="Name" required />
        <input name="price" aria-label="Price" placeholder="Price" type="number" min="0" step="0.01" required />
        <button>Add</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <input aria-label="Search" placeholder="Search" onChange={e => setSearch(e.target.value)} />
      <ul>
        {products.filter(p => (p.name ?? "").toLowerCase().includes(search.trim().toLowerCase())).map(p => (
          <li key={p._id}>
            {p.name} - Rs. {p.price}{" "}
            <button onClick={() => edit(p)}>Edit</button>{" "}
            <button onClick={() => {
              if (confirm("Delete " + p.name + "?")) change("DELETE", "/" + p._id);
            }}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
