import React from "react";
import SubmitForm from "./components/SubmitForm";
import Dashboard from "./components/Dashboard";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Sustainability Dashboard</h1>
      <SubmitForm />
      <hr />
      <Dashboard />
    </div>
  );
}
