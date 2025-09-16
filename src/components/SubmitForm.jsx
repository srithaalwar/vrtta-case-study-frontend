import React, { useState } from "react";
import axios from "axios";

export default function SubmitForm() {
  const [form, setForm] = useState({
    product_name: "",
    materials: "",
    weight_grams: "",
    gwp: "",
    cost: "",
    circularity: "",
    transport: "",
    packaging: "",
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handle = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const payload = {
        product_name: form.product_name,
        materials: form.materials
          ? form.materials.split(",").map((m) => m.trim())
          : [],
        weight_grams: parseFloat(form.weight_grams || 0),
        gwp: parseFloat(form.gwp || 0),
        cost: parseFloat(form.cost || 0),
        circularity: parseFloat(form.circularity || 0),
        transport: form.transport,
        packaging: form.packaging,
      };

      const res = await axios.post(
        "http://127.0.0.1:5000/score",
        payload
      );
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Submit Product</h2>
      <form onSubmit={submit} style={{ display: "grid", gap: "10px", maxWidth: "400px" }}>
        <input
          name="product_name"
          placeholder="Name"
          value={form.product_name}
          onChange={handle}
          required
        />
        <input
          name="materials"
          placeholder="Materials (comma separated)"
          value={form.materials}
          onChange={handle}
        />
        <input
          type="number"
          name="weight_grams"
          placeholder="Weight (grams)"
          value={form.weight_grams}
          onChange={handle}
          required
        />
        <input
          type="number"
          name="gwp"
          placeholder="GWP"
          value={form.gwp}
          onChange={handle}
          required
        />
        <input
          type="number"
          name="cost"
          placeholder="Cost"
          value={form.cost}
          onChange={handle}
          required
        />
        <input
          type="number"
          name="circularity"
          placeholder="Circularity (0–100)"
          value={form.circularity}
          onChange={handle}
          required
        />
        <select
          name="transport"
          value={form.transport}
          onChange={handle}
          required
        >
          <option value="">--Transport--</option>
          <option value="air">Air</option>
          <option value="sea">Sea</option>
          <option value="road">Road</option>
          <option value="rail">Rail</option>
        </select>
        <select
          name="packaging"
          value={form.packaging}
          onChange={handle}
          required
        >
          <option value="">--Packaging--</option>
          <option value="recyclable">Recyclable</option>
          <option value="biodegradable">Biodegradable</option>
          <option value="compostable">Compostable</option>
          <option value="non-recyclable">Non-recyclable</option>
        </select>
        <button type="submit">Submit</button>
      </form>

      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h3>Result</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
