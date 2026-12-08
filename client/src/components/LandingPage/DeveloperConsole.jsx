import React, { useState } from "react";
import { INITIAL_API_KEYS, INITIAL_SESSIONS } from "../../data/authifyData.js";

export function DeveloperConsole() {
  const [consoleTab, setConsoleTab] = useState("sessions");
  const [sessions, setSessions] = useState(INITIAL_SESSIONS);
  const [apiKeys, setApiKeys] = useState(INITIAL_API_KEYS);
  const [copiedKeyId, setCopiedKeyId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const revokeSession = (id) => {
    setSessions((prev) => prev.map((s) => (s.id === id ? { ...s, revoked: true } : s)));
  };

  const copyKey = (id, prefix) => {
    navigator.clipboard?.writeText(prefix);
    setCopiedKeyId(id);
    setTimeout(() => setCopiedKeyId(null), 1500);
  };

  const revokeKey = (id) => {
    setApiKeys((prev) => prev.map((k) => (k.id === id ? { ...k, revoked: true } : k)));
  };

  const createKey = () => {
    const created = {
      id: `key_${Date.now()}`,
      label: "Service Credential",
      prefix: `authify_live_${Math.random().toString(36).substring(2, 8)}...`,
      scopes: "auth:read",
      scopeStyle: "bg-[#dbe1ff]/60 text-[#003ea8] border-[#b4c5ff]",
      created: "Just now",
      revoked: false,
    };
    setApiKeys((prev) => [created, ...prev]);
  };

  const filteredKeys = apiKeys.filter(
    (k) =>
      k.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.prefix.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tabs = [
    { id: "sessions", label: `Active Sessions (${sessions.filter((s) => !s.revoked).length})`, icon: "devices" },
    { id: "keys", label: `API Keys (${apiKeys.filter((k) => !k.revoked).length})`, icon: "key" },
  ];

  return (
    <section className="mt-28" id="console">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium border border-[#2563eb]/25 bg-[#dbe1ff]/60 text-[#003ea8] mb-2">
            <span>SESSION &amp; RBAC CONSOLE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#1b1b1e]">
            Real-Time Developer Console
          </h2>
          <p className="text-[#434655] text-sm mt-1">
            Revoke active sessions across devices and manage scoped API credentials.
          </p>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-[#f0edf1] rounded-lg border border-[#e4e1e6] text-xs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setConsoleTab(tab.id)}
              className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 transition-all ${
                consoleTab === tab.id
                  ? "bg-[#2563eb] text-white font-medium shadow-sm"
                  : "text-[#434655] hover:text-[#1b1b1e]"
              }`}
            >
              <span className="material-symbols-outlined text-sm">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Active Sessions Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {sessions.map((session) => (
          <div
            key={session.id}
            className={`glass-card interactive-card rounded-xl p-6 border flex flex-col justify-between ${
              session.isCurrent ? "border-[#2563eb]/40" : "border-[#e4e1e6]"
            } ${session.revoked ? "opacity-45 pointer-events-none" : ""}`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span
                    className={`material-symbols-outlined text-xl ${
                      session.isCurrent ? "text-[#2563eb]" : "text-[#434655]"
                    }`}
                  >
                    {session.icon}
                  </span>
                  <span className="text-sm font-display font-semibold">{session.device}</span>
                </div>

                {session.isCurrent ? (
                  <span className="px-2 py-0.5 rounded-full bg-[#6ffbbe]/40 border border-[#4edea3] text-[10px] font-mono text-[#005236] font-medium">
                    Current
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => revokeSession(session.id)}
                    className="px-2.5 py-0.5 rounded bg-[#ffdad6] hover:bg-[#ba1a1a]/15 border border-[#ba1a1a]/30 text-[11px] text-[#93000a] font-medium"
                  >
                    {session.revoked ? "Revoked" : "Revoke"}
                  </button>
                )}
              </div>

              <div className="space-y-1.5 text-xs font-mono text-[#434655]">
                <div className="flex justify-between">
                  <span className="text-[#737686]">IP:</span>
                  <span className="text-[#1b1b1e] font-medium">{session.ip}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#737686]">Location:</span>
                  <span className="text-[#1b1b1e] font-medium">{session.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#737686]">Session:</span>
                  <span className="text-[#2563eb]">{session.fingerprint}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#e4e1e6] flex justify-between text-[11px]">
              <span className="text-[#737686]">{session.statusText}</span>
              <span className="text-[#737686] font-mono">{session.clientType}</span>
            </div>
          </div>
        ))}
      </div>

      {/* API Keys Table */}
      <div className="glass-card rounded-xl overflow-hidden border border-[#c3c6d7]">
        <div className="p-4 sm:p-5 bg-[#f6f2f7] border-b border-[#e4e1e6] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#2563eb] text-lg">vpn_key</span>
            <h3 className="text-sm font-display font-semibold">Scoped API Credentials</h3>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tokens..."
              className="w-full sm:w-56 bg-white text-xs rounded-lg px-3 py-1.5 border border-[#c3c6d7] focus:outline-none focus:ring-1 focus:ring-[#2563eb]"
            />
            <button
              type="button"
              onClick={createKey}
              className="px-3 py-1.5 rounded-lg bg-[#2563eb] hover:bg-[#004ac6] text-white text-xs font-semibold flex items-center gap-1 flex-shrink-0"
            >
              <span className="material-symbols-outlined text-sm">add</span>
              <span>Create Key</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto bg-white">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#e4e1e6] bg-[#fbf8fc] text-[#434655] text-[11px]">
                <th className="py-3 px-4 font-semibold uppercase">Key Label</th>
                <th className="py-3 px-4 font-semibold uppercase">Token Prefix</th>
                <th className="py-3 px-4 font-semibold uppercase">Scopes</th>
                <th className="py-3 px-4 font-semibold uppercase">Created</th>
                <th className="py-3 px-4 font-semibold uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e4e1e6] font-mono">
              {filteredKeys.map((item) => (
                <tr key={item.id} className={item.revoked ? "opacity-40" : "hover:bg-[#f6f2f7]"}>
                  <td className="py-3.5 px-4 font-sans font-medium">{item.label}</td>
                  <td className="py-3.5 px-4 text-[#2563eb]">{item.prefix}</td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2 py-0.5 rounded text-[11px] border ${item.scopeStyle}`}>
                      {item.scopes}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-sans text-[#434655]">{item.created}</td>
                  <td className="py-3.5 px-4 text-right space-x-1">
                    <button
                      type="button"
                      onClick={() => copyKey(item.id, item.prefix)}
                      className="p-1 text-[#737686] hover:text-[#2563eb]"
                      title="Copy Key"
                    >
                      <span className="material-symbols-outlined text-sm">
                        {copiedKeyId === item.id ? "check" : "content_copy"}
                      </span>
                    </button>
                    <button
                      type="button"
                      disabled={item.revoked}
                      onClick={() => revokeKey(item.id)}
                      className="p-1 text-[#737686] hover:text-[#ba1a1a]"
                      title="Revoke Key"
                    >
                      <span className="material-symbols-outlined text-sm">block</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}