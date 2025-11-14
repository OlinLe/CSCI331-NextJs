"use client";

import { useEffect, useState } from "react";

export default function Store() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data); // should be 20 products
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    }

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ marginTop: "2rem" }}>
      <h2>Fake Store</h2>
      <p>Search product titles from fakestoreapi.com:</p>

      <input
        type="text"
        placeholder="Search by product title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "0.5rem",
          width: "100%",
          maxWidth: "400px",
          marginBottom: "1rem",
        }}
      />

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "1rem",
        }}
      >
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: "0.5rem" }}>
              Image
            </th>
            <th style={{ border: "1px solid #ccc", padding: "0.5rem" }}>
              Title
            </th>
            <th style={{ border: "1px solid #ccc", padding: "0.5rem" }}>
              Price
            </th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.map((product) => (
            <tr key={product.id}>
              <td
                style={{
                  border: "1px solid #ccc",
                  padding: "0.5rem",
                  textAlign: "center",
                }}
              >
                <img
                  src={product.image}
                  alt={product.title}
                  style={{ maxWidth: "50px", maxHeight: "50px" }}
                />
              </td>
              <td style={{ border: "1px solid #ccc", padding: "0.5rem" }}>
                {product.title}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "0.5rem" }}>
                ${product.price.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

