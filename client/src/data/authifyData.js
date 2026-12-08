export const SDK_SNIPPETS = {
  react: {
    label: "React",
    filename: "myauthify-client.js",
    code: `import { createAuthClient } from "@myauthify/react";

// 1. Initialize type-safe client
export const authClient = createAuthClient({
  baseURL: "http://localhost:4000/api/auth",
  credentials: "include" // Sends HttpOnly session cookies
});

// 2. Sign in & inspect reactive session state
await authClient.signIn.email({ email, password });
const { data: session } = authClient.useSession();`,
  },
  next: {
    label: "Next.js",
    filename: "middleware.js",
    code: `import { authMiddleware } from "@myauthify/nextjs/server";

// Edge & Node route protection with Redis session lookup
export default authMiddleware({
  publicRoutes: ["/", "/login", "/api/health"],
  onRevokedSession: () => Response.redirect("/login?reason=revoked")
});

export const config = { matcher: ["/dashboard/:path*"] };`,
  },
  express: {
    label: "Express SDK",
    filename: "server.js",
    code: `import express from "express";
import { requireSession, requireRole } from "@myauthify/express";

const app = express();

// RBAC & session-protected route
app.delete(
  "/api/v1/users/:id",
  requireSession(),
  requireRole(["admin"]),
  (req, res) => res.json({ deleted: true, actor: req.user.id })
);`,
  },
  curl: {
    label: "cURL",
    filename: "terminal.sh",
    code: `# Authenticate and receive HttpOnly session cookie + CSRF token
curl -i -X POST http://localhost:4000/api/auth/sign-in \\
  -H "Content-Type: application/json" \\
  -d '{ "email": "alex@developer.io", "password": "StrongPassword123!" }'`,
  },
};

export const INITIAL_SESSIONS = [
  {
    id: "sess_1",
    device: "Chrome on Linux (Omarchy)",
    icon: "laptop_mac",
    ip: "127.0.0.1",
    location: "Bengaluru, IN",
    fingerprint: "fp_892b9fae...",
    statusText: "Active just now",
    clientType: "HttpOnly Cookie",
    isCurrent: true,
    revoked: false,
  },
  {
    id: "sess_2",
    device: "Pixel Mobile Browser",
    icon: "smartphone",
    ip: "172.56.21.8",
    location: "Bengaluru, IN",
    fingerprint: "fp_410a82ec...",
    statusText: "Last seen 24m ago",
    clientType: "Mobile Client",
    isCurrent: false,
    revoked: false,
  },
  {
    id: "sess_3",
    device: "CLI Integration Runner",
    icon: "terminal",
    ip: "::1 localhost",
    location: "Local Container",
    fingerprint: "fp_cli_9901f...",
    statusText: "Last seen 2h ago",
    clientType: "OAuth 2.0 Grant",
    isCurrent: false,
    revoked: false,
  },
];

export const INITIAL_API_KEYS = [
  {
    id: "key_1",
    label: "Production Backend",
    prefix: "authify_live_9f8a4e...",
    scopes: "auth:read, auth:write",
    scopeStyle: "bg-[#dbe1ff]/60 text-[#003ea8] border-[#b4c5ff]",
    created: "2 days ago",
    revoked: false,
  },
  {
    id: "key_2",
    label: "Staging Webhook",
    prefix: "authify_test_3b11cd...",
    scopes: "webhooks:dispatch",
    scopeStyle: "bg-[#f0edf1] text-[#434655] border-[#c3c6d7]",
    created: "1 week ago",
    revoked: false,
  },
  {
    id: "key_3",
    label: "Admin Audit Service",
    prefix: "authify_live_aa8100...",
    scopes: "sessions:revoke",
    scopeStyle: "bg-[#ffdbca]/70 text-[#783200] border-[#ffb690]",
    created: "Aug 18, 2026",
    revoked: false,
  },
];

export const FEATURE_CARDS = [
  {
    title: "HttpOnly Cookie Sessions",
    description:
      "Stateful session storage with instant revocation, sliding expiration, and zero localStorage XSS exposure.",
    icon: "devices_fold",
    iconWrapperClass: "bg-[#dbe1ff] border-[#b4c5ff] text-[#2563eb]",
    hoverBorderClass: "hover:border-[#2563eb]/50",
    hoverTitleClass: "group-hover:text-[#2563eb]",
  },
  {
    title: "RBAC & Permission Layer",
    description:
      "Granular role-based access control middleware paired with Redis rate limiting and strict CSRF/CORS headers.",
    icon: "vpn_key",
    iconWrapperClass: "bg-[#6ffbbe]/40 border-[#4edea3] text-[#006242]",
    hoverBorderClass: "hover:border-[#007d55]/50",
    hoverTitleClass: "group-hover:text-[#006242]",
  },
  {
    title: "Type-Safe Client SDK",
    description:
      "End-to-end client SDK (authClient.signIn()) with Zod schema validation and reactive session hooks.",
    icon: "data_object",
    iconWrapperClass: "bg-[#ffdbca] border-[#ffb690] text-[#9d4300]",
    hoverBorderClass: "hover:border-[#fd761a]/50",
    hoverTitleClass: "group-hover:text-[#9d4300]",
  },
  {
    title: "Argon2id Password Hashing",
    description:
      "Memory-hard Argon2id hashing alongside verified email confirmation and password reset token workflows.",
    icon: "shield_lock",
    iconWrapperClass: "bg-[#ffdbca] border-[#ffb690] text-[#9d4300]",
    hoverBorderClass: "hover:border-[#fd761a]/50",
    hoverTitleClass: "group-hover:text-[#9d4300]",
  },
  {
    title: "OAuth 2.0 & OIDC Plugins",
    description:
      "Drop-in Google and GitHub provider integrations with automatic account linking and state verification.",
    icon: "fingerprint",
    iconWrapperClass: "bg-[#6ffbbe]/40 border-[#4edea3] text-[#006242]",
    hoverBorderClass: "hover:border-[#007d55]/50",
    hoverTitleClass: "group-hover:text-[#006242]",
  },
  {
    title: "Drizzle ORM & Indexed Migrations",
    description:
      "PostgreSQL migration pipeline for local and production with indexed foreign keys on high-traffic fields.",
    icon: "cloud_sync",
    iconWrapperClass: "bg-[#f0edf1] border-[#c3c6d7] text-[#1b1b1e]",
    hoverBorderClass: "hover:border-[#2563eb]/50",
    hoverTitleClass: "group-hover:text-[#2563eb]",
  },
];