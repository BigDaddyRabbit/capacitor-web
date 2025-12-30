import React, { useState } from "react";
import { supabase } from "./supabase";

export default function RequestFunds() {
  const [amount, setAmount] = useState("");

  const handleRequest = async () => {
    if (!amount) return;

    await supabase.from("transactions").insert([
      { amount: Number(amount), type: "request" }
    ]);

    setAmount("");
  };

  return (
    <div>
      <h2>Request Funds</h2>
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={handleRequest}>Request</button>
    </div>
  );
}
