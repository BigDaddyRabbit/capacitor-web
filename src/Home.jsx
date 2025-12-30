import React from "react";

export default function Home({ store }) {
  const {
    balance,
    delayHours,
    chargeRate,
    withdrawals,
  } = store;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Capacitor App</h1>
      <h2>Balance: ${balance.toFixed(2)}</h2>
      <p>Charge delay: {delayHours} hours</p>
      <p>Charge rate: {(chargeRate * 100).toFixed(2)}%</p>

      <h3>Pending Withdrawals</h3>
      {withdrawals.length === 0 ? (
        <p>No pending withdrawals</p>
      ) : (
        <ul>
          {withdrawals.map((w) => (
            <li key={w.id}>
              ${w.amount.toFixed(2)} - {w.reason} - Status: {w.status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
