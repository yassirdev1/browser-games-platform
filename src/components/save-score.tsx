"use client";
import { useState } from "react";
export function SaveScore({ gameSlug, value }: { gameSlug: string; value: number }) {
  const [status, setStatus] = useState("");
  async function save() {
    setStatus("Saving…");
    try {
      const response = await fetch("/api/scores", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ gameSlug, value }) });
      const data = await response.json();
      setStatus(response.ok ? "Score saved as guest" : data.error ?? "Could not save score");
    } catch { setStatus("Could not reach the server"); }
  }
  return <div className="mt-4 flex flex-col items-center gap-2"><button onClick={save} className="rounded-xl bg-violet-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-violet-400">Save score</button><p aria-live="polite" className="text-xs text-slate-400">{status || "Guest mode · Sign-in coming soon"}</p></div>;
}
