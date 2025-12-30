import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export function useCapacitorStore() {
  const [balance, setBalance] = useState(0);
  const [delayHours, setDelayHours] = useState(36);
  const [chargeRate, setChargeRate] = useState(0.03);
  const [withdrawals, setWithdrawals] = useState([]);

  useEffect(() => {
    loadAll();
  }, []);

  // -------------------------
  // Load everything from Supabase
  // -------------------------
  async function loadAll() {
    const { data: bal } = await supabase
      .from("balance")
      .select("*")
      .single();

    const { data: settings } = await supabase
      .from("settings")
      .select("*")
      .single();

    const { data: w } = await supabase
      .from("withdrawals")
      .select("*")
      .order("requested_at", { ascending: false });

    let currentBalance = Number(bal.amount);

    // Apply accrued charge to balance
    if (settings) {
      const now = new Date();
      w.forEach((item) => {
        if (item.status === "pending") {
          const hoursPassed =
            (now - new Date(item.requested_at)) / (1000 * 60 * 60);
          const chargeMultiplier = Math.min(hoursPassed / delayHours, 1);
          currentBalance += item.amount * chargeRate * chargeMultiplier;
        }
      });
    }

    setBalance(currentBalance);
    setDelayHours(settings.delay_hours);
    setChargeRate(settings.charge_rate);
    setWithdrawals(w || []);
  }

  // -------------------------
  // Request a new withdrawal
  // -------------------------
  async function requestWithdrawal(amount, reason) {
    const releaseAt = new Date(Date.now() + delayHours * 60 * 60 * 1000);

    await supabase.from("withdrawals").insert({
      amount,
      reason,
      release_at: releaseAt,
      status: "pending",
    });

    loadAll();
  }

  // -------------------------
  // Cancel a pending withdrawal
  // -------------------------
  async function cancelWithdrawal(id) {
    await supabase.from("withdrawals").delete().eq("id", id);
    loadAll();
  }

  return {
    balance,
    delayHours,
    chargeRate,
    withdrawals,
    requestWithdrawal,
    cancelWithdrawal,
    setDelayHours,
    setChargeRate,
  };
}
