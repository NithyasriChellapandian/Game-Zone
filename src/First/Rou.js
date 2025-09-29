import React, { useState } from "react";

export default function AmountApp() {
  const [amount, setAmount] = useState("");
  const [amounts, setAmounts] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Add or Update Amount
  const handleAdd = () => {
    if (!amount) return;

    if (editIndex !== null) {
      const updatedAmounts = [...amounts];
      updatedAmounts[editIndex] = parseFloat(amount);
      setAmounts(updatedAmounts);
      setEditIndex(null);
    } else {
      setAmounts([...amounts, parseFloat(amount)]);
    }
    setAmount("");
  };

  // Delete Amount
  const handleDelete = (index) => {
    const filtered = amounts.filter((_, i) => i !== index);
    setAmounts(filtered);
  };

  // Edit Amount
  const handleEdit = (index) => {
    setAmount(amounts[index]);
    setEditIndex(index);
  };

  // Calculate Total
  const total = amounts.reduce((acc, curr) => acc + curr, 0);

  return (
    <div style={{ margin: "20px", fontFamily: "Arial" }}>
      <h2>Amount Calculator</h2>

      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Enter amount"
      />
      <button onClick={handleAdd}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      <h3>Amounts List</h3>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>#</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {amounts.map((amt, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{amt}</td>
              <td>
                <button onClick={() => handleEdit(index)}>Edit</button>
                <button onClick={() => handleDelete(index)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Total: {total}</h3>
    </div>
  );
}
