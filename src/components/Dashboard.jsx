import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  PieChart,
  Pie,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchData = () => {
      axios.get("http://127.0.0.1:5000/score-summary").then((r) =>
        setSummary(r.data)
      );
      axios.get("http://127.0.0.1:5000/history").then((r) =>
        setHistory(r.data)
      );
    };

    fetchData(); // initial load
    const interval = setInterval(fetchData, 5000); // auto-refresh every 5s

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  if (!summary) return <div>Loading...</div>;

  // Ratings for PieChart
  const ratingData = Object.entries(summary.ratings).map(([k, v]) => ({
    name: k,
    value: v,
  }));

  // Scores per product for BarChart
  const barData = history.map((h) => ({
    name: h.product_name,
    score: h.score, // ✅ matches backend JSON
  }));

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Summary</h2>
      <p>
        Total products: {summary.total_products} • Average score:{" "}
        {summary.average_score}
      </p>

      <PieChart width={300} height={300}>
        <Pie
          data={ratingData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={80}
          label
        />
        <Tooltip />
      </PieChart>

      <h3>Scores per product</h3>
      <BarChart width={600} height={250} data={barData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="score" fill="#4a90e2" />
      </BarChart>

      <h3>Top Issues</h3>
      <ul>
        {summary.top_issues.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}
