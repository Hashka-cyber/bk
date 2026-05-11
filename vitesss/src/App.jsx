import { useState } from "react";

export default function App() {
  const [transactions, setTransactions] = useState([
    "Salary",
    "Groceries",
    "Rent"
  ]);

  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");

  function addTransaction() {
    if (!input) return;
    setTransactions([...transactions, input]);
    setInput("");
  }

  const filtered = transactions.filter((t) =>
    t.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Bank App</h1>

      {/* SEARCH */}
      <input
        placeholder="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* ADD */}
      <input
        placeholder="add transaction"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={addTransaction}>Add</button>

      {/* LIST */}
      <ul>
        {filtered.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}