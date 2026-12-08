export const RECENT_AUTH_EVENTS = [
  {
    id: "evt_1",
    email: "elena.vance@acme.dev",
    action: "Sign-in",
    region: "us-east-1",
    method: "Passkey",
    badgeStyle: "bg-[#dbe1ff]/70 text-[#2563eb] border-[#b4c5ff]",
    time: "2m ago",
  },
  {
    id: "evt_2",
    email: "marcus.chen@acme.dev",
    action: "Sign-in",
    region: "eu-central-1",
    method: "GitHub",
    badgeStyle: "bg-[#f0edf1] text-[#1b1b1e] border-[#c3c6d7]",
    time: "5m ago",
  },
  {
    id: "evt_3",
    email: "sarah.kim@acme.dev",
    action: "Sign-in",
    region: "us-west-2",
    method: "Email",
    badgeStyle: "bg-[#6ffbbe]/40 text-[#006242] border-[#4edea3]",
    time: "14m ago",
  },
  {
    id: "evt_4",
    email: "david.okafor@acme.dev",
    action: "Sign-in",
    region: "ap-southeast-1",
    method: "Passkey",
    badgeStyle: "bg-[#dbe1ff]/70 text-[#2563eb] border-[#b4c5ff]",
    time: "28m ago",
  },
  {
    id: "evt_5",
    email: "alex.rivera@acme.dev",
    action: "Sign-in",
    region: "us-east-1",
    method: "GitHub",
    badgeStyle: "bg-[#f0edf1] text-[#1b1b1e] border-[#c3c6d7]",
    time: "1h ago",
  },
];

export const SIDEBAR_ITEMS = [
  { id: "overview", label: "Overview", icon: "grid_view" },
  { id: "keys", label: "API Keys", icon: "vpn_key" },
  { id: "sessions", label: "Sessions", icon: "devices" },
  { id: "webhooks", label: "Webhooks", icon: "webhook" },
  { id: "settings", label: "Settings", icon: "settings" },
];

export function getQuickstartSnippets(project) {
  const formattedPlugins =
    project.plugins && project.plugins.length > 0
      ? project.plugins.map((p) => p.toLowerCase().replace(/[^a-z0-9]/g, ""))
      : ["passkey", "github", "email"];

  return {
    "Next.js": `import { myAuthify } from "@myauthify/nextjs";

export const auth = myAuthify({
  projectId: "${project.id}",
  providers: ${JSON.stringify(formattedPlugins)},
  edgeCache: true,
});`,
    React: `import { createAuthClient } from "@myauthify/react";

export const authClient = createAuthClient({
  projectId: "${project.id}",
  baseURL: "https://auth.myauthify.internal/v1",
  credentials: "include",
});`,
    Express: `import express from "express";
import { myAuthifyMiddleware } from "@myauthify/express";

const app = express();
app.use(myAuthifyMiddleware({ projectId: "${project.id}" }));`,
  };
}