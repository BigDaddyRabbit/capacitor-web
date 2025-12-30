// src/store.js
import { useState } from "react";

export function useCapacitorStore() {
  const [balance, setBalance] = useState(2430);
  const [delayHours, setDelayHours] = useState(36);
  const [chargeRate, setChargeRate] = useState(0.03);
  const [withdrawals, setWithdrawals] = useState([]);

  function requestWithdrawal(amount, reason) {
    const now = Date.now();
    setWithdrawals([
      ...withdrawals,
      {
        id: crypto.randomUUID(),
        amount,
        reason,
        requestedAt: now,
        releaseAt: now + delayHours * 60 * 60 * 1000,
        status: "pending",
      },
    ]);
  }

  function cancelWithdrawal(id) {
    setWithdrawals(withdrawals.filter(w => w.id !== id));
  }

  function processReleases() {
    const now = Date.now();
    const releasable = withdrawals.filter(
      w => w.status === "pending" && now >= w.releaseAt
    );

    if (releasable.length > 0) {
      let total = 0;
      releasable.forEach(w => (total += w.amount));
      setBalance(b => b - total);
      setWithdrawals(
        withdrawals.map(w =>
          now >= w.releaseAt ? { ...w, status: "released" } : w
        )
      );
    }
  }

  return {
    balance,
    delayHours,
    chargeRate,
    withdrawals,
    requestWithdrawal,
    cancelWithdrawal,
    processReleases,
    setDelayHours,
    setChargeRate,
  };
}
