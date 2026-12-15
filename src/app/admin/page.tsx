"use client";

import { useState } from "react";

type Row = Record<string, string | number>;
const SHEET = "https://docs.google.com/spreadsheets/d/1A3-Xxd6DuRr_XuNZMcQKZIChGp9_q0xGtsI5_weghCU/edit";

export default function Admin() {
  const [password, setPassword] = useState("");
  const [data, setData] = useState<{ training: Row[]; patient: Row[]; connected: boolean } | null>(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"training" | "patient">("training");

  async function load() {
    setError("");
    const res = await fetch("/api/leads", { headers: { "x-admin-password": password } });
    if (!res.ok) {
      setError("Wrong password, or ADMIN_PASSWORD is not set in Vercel yet.");
      return;
    }
    setData(await res.json());
  }

  const rows = data ? data[tab] : [];
  const counts = (list: Row[]) =>
    ["New", "Contacted", "Booked", "Enrolled", "Lost"].map((s) => [s, list.filter((r) => r.Status === s).length] as const);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <p className="type-eyebrow text-burgundy">Dubai Beauty Center</p>
      <h1 className="font-display type-h1 mt-3">Leads admin</h1>
      <p className="mt-3 max-w-2xl text-espresso/72">
        Training Academy and patient quiz leads. Statuses are managed in the Google Sheet:
        New, Contacted, Booked, Enrolled, Lost.
      </p>
      <a href={SHEET} target="_blank" rel="noreferrer" className="btn btn-dark btn-sm mt-5">
        Open Google Sheet
      </a>

      {!data ? (
        <form
          className="mt-8 flex max-w-md gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            load();
          }}
        >
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            className="w-full rounded-full border border-espresso/15 bg-white px-5 py-3.5 font-semibold outline-none focus:border-burgundy"
          />
          <button className="btn btn-primary">View leads</button>
        </form>
      ) : (
        <>
          {!data.connected && (
            <p className="mt-6 rounded-3xl bg-sand/70 p-5 font-semibold">
              Sheet webhook is not connected yet. Deploy docs/leads-apps-script.gs and set LEADS_WEBHOOK_URL,
              LEADS_TOKEN and ADMIN_PASSWORD in Vercel. Leads still arrive through WhatsApp meanwhile.
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-2">
            {(["training", "patient"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold ${tab === t ? "bg-espresso text-ivory" : "bg-white ring-1 ring-espresso/10"}`}
              >
                {t === "training" ? "Training leads" : "Patient leads"} ({data[t].length})
              </button>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            {counts(rows).map(([s, n]) => (
              <span key={s} className="rounded-full bg-cream px-4 py-2 text-sm font-bold ring-1 ring-espresso/10">
                {s}: {n}
              </span>
            ))}
          </div>
          <div className="mt-6 overflow-x-auto rounded-[28px] bg-white shadow-lg shadow-espresso/5">
            {rows.length === 0 ? (
              <p className="p-8 text-espresso/70">No leads yet in this tab.</p>
            ) : (
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead>
                  <tr className="bg-burgundy text-ivory">
                    {Object.keys(rows[0]).map((h) => (
                      <th key={h} className="px-4 py-3 font-bold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={i} className="border-t border-espresso/8">
                      {Object.values(r).map((v, j) => (
                        <td key={j} className="px-4 py-3">{String(v)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
      {error && <p className="mt-4 font-semibold text-burgundy">{error}</p>}
    </div>
  );
}
