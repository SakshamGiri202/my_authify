import React, { useState } from "react";

export function WebhooksTab({ project }) {
  const [webhookUrl, setWebhookUrl] = useState(`https://api.${project.slug}.app/webhooks/myauthify`);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <form onSubmit={handleSave} className="bg-white rounded-xl border border-[#e4e1e6] p-6 max-w-2xl">
      <h2 className="text-lg font-display font-bold text-[#1b1b1e] mb-1">Webhook Endpoints</h2>
      <p className="text-xs text-[#434655] mb-4">
        Receive signed HMAC-SHA256 payloads on user sign-in, signup, and session revocation.
      </p>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="url"
          required
          value={webhookUrl}
          onChange={(e) => setWebhookUrl(e.target.value)}
          className="flex-1 rounded-lg border border-[#c3c6d7] bg-[#fbf8fc] px-3.5 py-2 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-[#2563eb] hover:bg-[#004ac6] text-white text-xs font-semibold cursor-pointer"
        >
          {saved ? "Saved!" : "Save Endpoint"}
        </button>
      </div>
    </form>
  );
}