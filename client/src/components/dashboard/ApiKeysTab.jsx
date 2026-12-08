import React, { useState } from "react";
import { INITIAL_API_KEYS } from "../../data/authifyData.js";

export function ApiKeysTab({ project, environment }) {
  const [apiKeys, setApiKeys] = useState(INITIAL_API_KEYS);
  const [copiedId, setCopiedId] = useState(null);

  const handleCreateKey = () => {
    const newKey = {
      id: `key_${Date.now()}`,
      label: `${project.slug} Service Key`,
      prefix: `authify_${environment === "Production" ? "live" : "test"}_${Math.random()
        .toString(36)
        .substring(2, 8)}...`,
      scopes: "auth:read, auth:write",
      scopeStyle: "bg-[#dbe1ff]/60 text-[#003ea8] border-[#b4c5ff]",
      created: "Just now",
      revoked: false,
    };
    setApiKeys((prev) => [newKey, ...prev]);
  };

  const handleCopy = (id, prefix) => {
    navigator.clipboard?.writeText(prefix);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="bg-white rounded-xl border border-[#e4e1e6] shadow-2xs overflow-hidden">
      <div className="p-5 border-b border-[#e4e1e6] flex items-center justify-between">
        <div>
          <h2 className="text-lg font-display font-bold text-[#1b1b1e]">API Keys</h2>
          <p className="text-xs text-[#434655]">
            Manage server secrets and publishable SDK keys for {project.slug}.
          </p>
        </div>
        <button
          type="button"
          onClick={handleCreateKey}
          className="px-3.5 py-2 rounded-lg bg-[#2563eb] hover:bg-[#004ac6] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          <span>Generate Key</span>
        </button>
      </div>
      <div className="divide-y divide-[#e4e1e6]">
        {apiKeys.map((k) => (
          <div key={k.id} className="p-4 px-5 flex items-center justify-between text-xs">
            <div>
              <div className="font-semibold text-[#1b1b1e]">{k.label}</div>
              <div className="font-mono text-[#2563eb] mt-0.5">{k.prefix}</div>
            </div>
            <div className="flex items-center gap-3">
              <span className={`px-2 py-0.5 rounded border text-[11px] font-mono ${k.scopeStyle}`}>
                {k.scopes}
              </span>
              <span className="text-[#737686] hidden sm:inline">{k.created}</span>
              <button
                type="button"
                onClick={() => handleCopy(k.id, k.prefix)}
                className="p-1 text-[#737686] hover:text-[#2563eb] cursor-pointer"
                title="Copy prefix"
              >
                <span className="material-symbols-outlined text-sm">
                  {copiedId === k.id ? "check" : "content_copy"}
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}