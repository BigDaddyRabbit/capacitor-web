// src/Settings.jsx
import React from "react";

export default function Settings({ store }) {
  return (
    <div className="screen">
      <h2>Settings</h2>

      <label>
        Charge Rate (%)
        <input
          type="number"
          step="0.01"
          value={store.chargeRate * 100}
          onChange={e => store.setChargeRate(e.target.value / 100)}
        />
      </label>

      <label>
        Withdrawal Delay (hours)
        <input
          type="number"
          value={store.delayHours}
          onChange={e => store.setDelayHours(Number(e.target.value))}
        />
      </label>

      <p className="footer">
        CAPACITOR works best when you don’t think about it.
      </p>
    </div>
  );
}
