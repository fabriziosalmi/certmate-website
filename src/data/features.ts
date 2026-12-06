/**
 * Features grid. Each item preserves the title + body copy from the
 * previous static index.html so search-engine snippets stay stable across
 * the migration.
 *
 * Icon names use the iconify collection prefix (`fa6-solid:` or
 * `fa6-brands:`) so the Icon component can resolve them at build time
 * without any runtime CSS / webfont. See astro.config.mjs for the
 * astro-icon integration that wires this up.
 */

export interface Feature {
  icon: string;
  title: string;
  body: string;
  /** A page of this site that says more, when there is one. */
  link?: { href: string; label: string };
}

export const features: Feature[] = [
  {
    icon: 'fa6-solid:hourglass-half',
    title: 'Ready for 47-Day Certificates',
    body:
      "Each certificate says when it renews, and the CA can move that date through ARI. Ask Let's Encrypt for its 45-day or 160-hour profile today, and for a certificate for a public IPv4 address, which it issues only in the 160-hour one.",
  },
  {
    icon: 'fa6-solid:arrows-rotate',
    title: 'Zero-Downtime Automation',
    body:
      'Certificates renew automatically: 30 days before expiry by default, earlier for those that live under 60 days, and when the CA asks.',
  },
  {
    icon: 'fa6-solid:cloud',
    title: 'Multi-Cloud Support',
    body:
      'Works with a wide range of DNS providers including Cloudflare, AWS, Azure, GCP, Hetzner, Porkbun, GoDaddy, ArvanCloud, Infomaniak, ACME-DNS with multi-account support for enterprise environments.',
  },
  {
    icon: 'fa6-solid:rocket',
    title: 'Enterprise-Ready',
    body:
      'Docker, Kubernetes, REST API, and monitoring built-in for production use.',
  },
  {
    icon: 'fa6-solid:users',
    title: 'Multi-Account Support',
    body:
      'Manage multiple accounts per DNS provider for enterprise environments, staging/production separation, and multi-region deployments.',
  },
  {
    icon: 'fa6-solid:download',
    title: 'Simple Integration',
    body: 'One-URL certificate downloads for easy automation and deployment.',
  },
  {
    icon: 'fa6-solid:shield-halved',
    title: 'Security-First',
    body:
      'Role-based access control (RBAC), scoped API keys with allowed_domains enforcement, operator-configurable per-endpoint API rate limits, audit logging, and secrets masked at rest in backups. The project runs recurring adversarial audits of its own code — the v2.20.0 hardening sweep and the v2.21.1 review that found and fixed a pre-existing critical OIDC/SSO auth bypass are both in the public release notes.',
  },
  {
    icon: 'fa6-solid:id-badge',
    title: 'OIDC / SSO',
    body:
      'Authorization Code + PKCE via Authlib, IdP-claim-based role mapping, JIT or link-by-email provisioning with mandatory `email_verified` gate, and a dedicated audit-logged settings endpoint. Tested against Keycloak, Authentik and Okta.',
  },
  {
    icon: 'fa6-solid:certificate',
    title: 'Multiple CA Support',
    body:
      "Let's Encrypt and ZeroSSL (free), Google Trust Services, DigiCert, SSL.com and Sectigo (ACME with EAB), Actalis (EU CA), any ACME-compatible private CA you run, such as step-ca, and a built-in CA for client certificates. A request for a CA that is not configured is refused, never issued by another CA.",
  },
  {
    icon: 'fa6-solid:server',
    title: 'ACME Server',
    body:
      "Be the ACME CA for your internal names and IPv4 addresses: certbot, lego, acme.sh and cert-manager get 45-day certificates from a root of CertMate's own, over http-01, dns-01 or tls-alpn-01, with renewal suggested through ARI. EAB keys say which names and networks each client may order. Off by default.",
  },
  {
    icon: 'fa6-solid:atom',
    title: 'Post-Quantum Cryptography',
    body:
      "In the Docker image, outbound TLS offers hybrid ML-KEM key exchange, which the Cloudflare API negotiates. The ACME server and the client certificate CA can sign with ML-DSA for your private PKI, and the inventory calls a certificate quantum-safe only when its key and its signature both are. Public certificates stay classical until a public CA issues ML-DSA.",
    link: { href: '/post-quantum/', label: 'What is post-quantum today' },
  },
  {
    icon: 'fa6-solid:clone',
    title: 'Two Certificates for One Domain',
    body:
      'A public certificate and one from your private CA for the same domain, each under a name of its own. Every action takes the name, and deploy hooks are told where each one is served.',
  },
  {
    icon: 'fa6-solid:gears',
    title: 'REST API + CLI',
    body: 'Complete programmatic control with Swagger/OpenAPI docs, plus a first-party Python SDK and terminal CLI (pip install certmate-cli).',
  },
  {
    icon: 'fa6-solid:terminal',
    title: 'Auto-Deploy Hooks',
    body:
      'Run shell commands after a certificate is created or renewed, to reload or push it where it is used, and, if you choose, when a client certificate is revoked.',
  },
  {
    icon: 'fa6-solid:globe',
    title: 'Flexible Challenges',
    body:
      'DNS-01 challenge support with domain aliases and multi-master DNS configurations.',
  },
  {
    icon: 'fa6-solid:robot',
    title: 'Model Context Protocol (MCP)',
    body:
      'Built-in Node.js MCP server providing tools for agentic AI assistants (like Claude, Gemini, etc.) to manage certificates and run diagnostics.',
  },
  {
    icon: 'fa6-solid:receipt',
    title: 'Agentic Audit Trail',
    body:
      'Every certificate action — including unattended scheduled renewals — is attributed to who or what acted (human, API token, or AI agent) and what triggered it, then written into a tamper-evident SHA-256 hash chain. An Ed25519-signed export (GET /api/audit/export) lets a third party verify the record off the box, without running or trusting CertMate, using a dependency-free verifier. Sensitive tokens and keys are still redacted from logs.',
  },
  {
    icon: 'fa6-solid:tower-broadcast',
    title: 'Deployment Verification',
    body:
      'Confirm a certificate is actually live, not just issued: per-certificate probes over https-tls, plain tls, or smtp-starttls on a configurable port, comparing the real peer certificate. Works through an outbound HTTP proxy (CONNECT) on locked-down hosts.',
  },
  {
    icon: 'fa6-solid:heart-pulse',
    title: 'Domain Health',
    body:
      'Opt-in: registration expiry from RDAP or WHOIS, and daily SPF, DMARC, MX, blocklist, HSTS and security-header checks. A check nobody could answer reports unknown, never a pass.',
  },
  {
    icon: 'fa6-solid:ghost',
    title: 'Zombie Certificate Scanner',
    body:
      'Identifies and cleans up orphan ("zombie") certificates no longer tracked in the active Certbot configuration.',
  },
];
