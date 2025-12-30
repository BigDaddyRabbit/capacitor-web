// src/RequestFunds.jsx
import React, { useState } from "react";

export default function RequestFunds({ store }) {
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("Emergency");

  function submit(e) {
    e.preventDefault();
    store.requestWithdrawal(Number(amount), reason);
    setAmount("");
  }

  return (
    <div className="screen">
      <h2>Request Funds</h2>

      <form onSubmit={submit}>
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          required
        />

        <select value={reason} onChange={e => setReason(e.target.value)}>
          <option>Emergency</option>
          <option>Repair</option>
          <option>Medical</option>
          <option>Opportunity</option>
          <option>Other</option>
        </select>

        <button type="submit">Request</button>
      </form>

      <h3>Pending</h3>
      {store.withdrawals
        .filter(w => w.status === "pending")
        .map(w => (
          <div key={w.id} className="pending">
            <div>
              ${w.amount} — releases in{" "}
              {Math.max(
                0,
                Math.round((w.releaseAt - Date.now()) / 3600000)
              )}h
            </div>
            <button onClick={() => store.cancelWithdrawal(w.id)}>
              Cancel
            </button>
          </div>
        ))}
    </div>
  );
}
