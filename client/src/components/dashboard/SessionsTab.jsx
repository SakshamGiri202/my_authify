import React, { useState } from "react";
import { INITIAL_SESSIONS } from "../../data/authifyData.js";

export function SessionsTab() {
  const [sessions, setSessions] = useState(INITIAL_SESSIONS);

  const revokeSession = (id) => {
    setSessions((prev) => prev.map((item) => (item.id === id ? { ...item, revoked: true } : item)));
  };

  return (
    <div className="space-y-4">
      <div className="mb-4">
        <h2 className="text-lg font-display font-bold text-[#1b1b1e]">Active Sessions</h2>
        <p className="text-xs text-[#434655]">
          Inspect and revoke live HttpOnly cookie sessions across user devices.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {sessions.map((s) => (
          <div
            key={s.id}
            className={`bg-white rounded-xl border border-[#e4e1e6] p-5 ${
              s.revoked ? "opacity-45" : ""
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-[#1b1b1e]">{s.device}</span>
              {!s.isCurrent && (
                <button
                  type="button"
                  onClick={() => revokeSession(s.id)}
                  className="px-2 py-0.5 rounded bg-[#ffdad6] text-[#93000a] text-[11px] font-semibold cursor-pointer"
                >
                  {s.revoked ? "Revoked" : "Revoke"}
                </button>
              )}
            </div>
            <div className="text-[11px] font-mono text-[#434655] space-y-1">
              <div>IP: {s.ip}</div>
              <div>Location: {s.location}</div>
              <div className="text-[#2563eb]">{s.fingerprint}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}