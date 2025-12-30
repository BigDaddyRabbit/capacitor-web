// src/Home.jsx
import React from "react";

export default function Home({ store }) {
  return (
    <div className="screen">
      <div className="balance">
        ${store.balance.toLocaleString()}
      </div>
      <div className="label">Charge Level</div>
      <div className="status">Stable</div>
    </div>
  );
}
