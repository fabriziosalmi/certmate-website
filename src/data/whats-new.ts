/**
 * "What's New" cards. Listed newest-first. Only the first card (the latest
 * release) is shown inline; WhatsNew.astro collapses the rest behind a native
 * <details> disclosure. Patch releases are folded into the nearest feature card.
 *
 * The lead card is the latest release line. Descriptions are drawn from RELEASE_NOTES.md in the app
 * repo; every claim is verifiable against the code.
 *
 * Each item maps to one card. Badge variants:
 *   - 'milestone' (highlighted v2.x release)
 *   - 'security'  (CVE / hardening / audit)
 *   - 'fix'       (bug fix release)
 *   - 'feature'   (feature delivery)
 */

import { releaseTag } from '~/data/site';

export type UpdateBadge = 'milestone' | 'security' | 'fix' | 'feature';

export interface UpdateCard {
  badge: UpdateBadge;
  badgeLabel: string;
  icon: string;
  title: string;
  description: string;
  /** Month and year, shown when the card has no `released` date. */
  date: string;
  /**
   * The day the GitHub release was published (YYYY-MM-DD), from
   * `gh release list`. For a card that folds several releases, the last one:
   * the release its link opens.
   */
  released?: string;
  /** Changes that can break an existing setup, listed apart from the prose. */
  beforeUpgrading?: string[];
  highlight?: boolean;
  href?: string;
}

export const updates: UpdateCard[] = [
  {
    badge: 'fix',
    badgeLabel: 'v2.64.3',
    icon: 'fa6-solid:tag',
    title: 'v2.64.3 - the ACME server reads every client key as a public key only, and the image installs josepy 2.4.0, urllib3 2.8.1 and filelock 4.4.2',
    description:
      'A security release. It fixes GHSA-52qw-4r2h-94qg (high) in the built-in ACME server, which is off by default, and moves three dependencies past advisories published in their own repositories. The API contract stays at 2.97.',
    date: 'December 2026',
    released: '2026-12-24',
    href: releaseTag('v2.64.3'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.64.0 - v2.64.2',
    icon: 'fa6-solid:shield-halved',
    title: 'v2.64.0-2.64.2 - the API answers 400 for a body it cannot read or a key it does not read, a settings save no longer holds every request, and the image moves to cryptography 51 with OpenSSL 4.1.1 and to certbot 5.10.0',
    description:
      'Some API requests that were answered 200 or 500 are now answered 400, and nothing is saved for them. On every path of the DNS account create and update, a field that holds an object or a list is refused and set_as_default must be a JSON boolean, and the create refuses, and names, a key it does not read. The deploy configuration refuses a key outside enabled, global_hooks, domain_hooks and targets. On the hook test, auto-renew, the DNS account writes and the deploy configuration, a body that is not a JSON object is a 400 INVALID_REQUEST, where several answered 500. A manual renewal that replaced nothing is audited as skipped, not as a successful renewal. A settings save no longer holds every request while its backup is built: on an instance with a 754 MB audit chain, POST /api/keys took 59 to 70 s. A renewal threshold of 45 days works for a Let\'s Encrypt certificate, Scan asks the registry again for a registration checked more than an hour ago, a certificate whose key CertMate cannot read is described as Unknown, and the weekly digest counts the certificates created and renewed. The certificate list shows each certificate\'s key as the crypto report classifies it. v2.64.1 moves the image to SQLAlchemy 2.1.10, Authlib 1.9.11 and cryptography 51.0.1, whose wheels carry OpenSSL 4.1.1, and the pages to Alpine 3.17.6, for their security fixes; CertMate does not use the code the SQLAlchemy and Authlib advisories name. v2.64.2 moves the image to certbot, acme and the official DNS plugins 5.10.0, and to pydantic 2.14.4, soupsieve 4.1.4 and filelock 4.3.3, past eleven advisories that their projects published only in their own GitHub repositories. The image\'s security scan now reads those repositories too, and SECURITY.md names the four advisories still open in the image and why CertMate does not reach them.',
    date: 'December 2026',
    released: '2026-12-11',
    beforeUpgrading: [
      'The API contract is 2.97, from 2.84, and unchanged in v2.64.1 and v2.64.2; no field is removed.',
      'A DNS account update sent as {"config": {...}}, as the documentation used to show, is refused: it stored the new token where issuance does not read it. Send the fields at the top level of the body.',
      'A deploy configuration wrapped in {"deploy_hooks": {...}} is refused: it was saved one level too deep, where its hooks never ran.',
      'POST /api/settings refuses "45", 45.5 and true for renewal_threshold_days.',
      'cryptography 51 refuses a certificate or a CSR whose subjectAltName names nothing, which RFC 5280 forbids: an import refuses such a certificate with a 400, and the inventory skips one already held.',
    ],
    href: releaseTag('v2.64.2'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.62.0 - v2.63.0',
    icon: 'fa6-solid:link',
    title: 'v2.62.0-2.63.0 - the crypto report names each certificate whose chain has a P-256 CA key, which Chrome blocks from 15 March 2027, and leaves private CAs out',
    description:
      'From 15 March 2027, 00:00 UTC, Chrome 164 and later block a TLS server certificate whose chain to a Chrome Root Store root has a CA certificate (root, intermediate or cross-signed) with an ECDSA P-256 key. The certificate\'s own key does not matter, and private CAs are not affected. The readiness report now names, for each certificate, the CA certificates with a P-256 key among those last seen above it, counts the certificates caught, and counts apart those with no chain seen, which it cannot judge. The inventory keeps the CA certificates above each certificate, from the chain.pem CertMate holds or from the chain a server sent, and the image\'s probe now reads that chain on Python 3.12, where it saw only the certificate before. Measured on 6 December 2026: Google Trust Services WE1 (which Cloudflare\'s Universal SSL uses) and WE2, and ZeroSSL ECC DV SSL CA 2, have P-256 keys; Let\'s Encrypt\'s ECDSA chain is P-384. A nightly fuzzer now checks that a name in an API key\'s scope is issued as a name in that scope. v2.63.0 leaves out what the rule leaves out: in a chain where no CA certificate is a root of Mozilla\'s root store or signed by one, checked by signature and not by name, the P-256 CA certificates are still named, with "private CA, not affected", and counted apart. Measured on CertMate\'s end-to-end bench, whose private step-ca root and intermediate are P-256, v2.62.0 counted 22 of 22 certificates as caught, all from that private CA. The printable report, its CSV and its JSON now leave out superseded certificates, as Inventory does, and a certificate with no CN is named by its first DNS name.',
    date: 'December 2026',
    released: '2026-12-07',
    beforeUpgrading: [
      'The API contract is 2.84, from 2.82 (2.83 in v2.62.0); no field is removed.',
      'A chain recorded by v2.62.0 is counted as before until CertMate reads it again: at startup for the certificates it holds, on the next discovery sweep for probed ones.',
    ],
    href: releaseTag('v2.63.0'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.61.0 - v2.61.1',
    icon: 'fa6-solid:file-signature',
    title: 'v2.61.0-2.61.1 - CertMate\'s own CAs can sign with ML-DSA, and the readiness report calls a certificate quantum-safe only when its key and its signature both are',
    description:
      'Post-quantum signatures (ML-DSA, FIPS 204) for the two CAs CertMate runs itself, the client certificate CA and the ACME server, for private PKI: mutual TLS between your own services, and devices you control. Publicly trusted certificates do not change: no public CA issues ML-DSA today, and a certificate for which no key type is chosen still gets the Default Certificate Key in Settings, RSA 2048 unless it was changed. The client CA can be created with an ML-DSA-44, ML-DSA-65 or ML-DSA-87 root, which signs its certificates and its CRL, and a client certificate can carry an ML-DSA key brought by a CSR; CertMate does not generate ML-DSA keys yet. The ACME server\'s root can be ML-DSA, or ECDSA P-256 or P-384, and it accepts an ML-DSA key in a CSR under any root: measured, certbot 5.8.0 gets such a certificate, lego 5.5.2 cannot read it, and acme.sh 3.1.5 refuses the CSR. The readiness report names ML-DSA, and calls a certificate quantum-safe only when its key and the signature on it both are. Whatever verifies these certificates has to know ML-DSA: OpenSSL 3.5 or later does, browsers do not. v2.61.1 ships filelock 4.3.2 in the image, which fixes the 30 advisories published against 4.2.4, and cross-spawn 7.1.2 in the MCP server\'s lock.',
    date: 'December 2026',
    released: '2026-12-06',
    beforeUpgrading: [
      'A CA that exists keeps its key: CERTMATE_CLIENT_CA_KEY_ALGORITHM and CERTMATE_ACME_CA_KEY_ALGORITHM are read when a CA is created, and the ACME server\'s root cannot be replaced yet. A value outside the accepted list stops the instance at start and names the variable.',
      'The API contract is 2.82, from 2.79, and unchanged in v2.61.1.',
    ],
    href: releaseTag('v2.61.1'),
  },
  {
    badge: 'security',
    badgeLabel: 'v2.59.0 - v2.60.1',
    icon: 'fa6-solid:shield-halved',
    title: 'v2.59.0-2.60.1 - a security release for API keys restricted to domains, acme-dns issues and renews again, and a health port that answers whatever the load',
    description:
      'Upgrade to v2.60.1 if you use API keys restricted to domains. A name in a request could be written as a URL: CertMate checked the name as it was written and issued for its host, so such a key could get a certificate for a name outside its domains, a wildcard included with DNS-01 (GHSA-rgmr-28xv-x42h). Names are now normalised before any check reads them, and an order on the ACME server for a name with a line break in it is refused. Up to v2.48.1 the key could also download the private key of that certificate; from v2.48.2 the download is refused. v2.59.0 makes acme-dns issue and renew again, after it failed from v2.51.1 to v2.58.0. It records client certificates and every download in Activity, keeps a failed renewal on its certificate instead of listing it as a second one, shows the saved state of every setting and the last check of every account, and reworks the interface for phones and screen readers. v2.60.0 lets overlapping certificate listings share one read, answers /health on a port of its own while every request thread is busy, keeps the single-label and IP names of an imported certificate, takes the CA account a reissue is given, and lets one email address belong to one user only. v2.60.1 makes the health port answer whatever its other clients do, and its image carries the libzstd1 that fixes CVE-2026-124851.',
    date: 'December 2026',
    released: '2026-12-01',
    beforeUpgrading: [
      'Until you upgrade to v2.60.1, revoke the operator keys that have allowed domains. Then look for certificates that cover a name outside a key\'s domains.',
      'From v2.60.0 an email address belongs to one user: SSO does not link or create a user for an address another user holds.',
      'From v2.60.0 the container also listens on port 8001 for /health, inside the container only. A healthcheck of your own that asks :8000/health keeps working.',
      'The API contract is 2.79: 2.75 with v2.59.0, 2.79 with v2.60.0, and unchanged in v2.60.1.',
    ],
    href: releaseTag('v2.60.1'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.56.0 - v2.58.0',
    icon: 'fa6-solid:key',
    title: 'v2.56.0-2.58.0 - ECDSA client certificates and CA, certbot gets certificates from CertMate\'s ACME server, and a failed issuance says what to check',
    description:
      'A client certificate can have an ECDSA P-256 or P-384 key or a larger RSA key, and the client CA can be created with an ECDSA key, so a whole chain can be ECDSA P-384 as WPA3-Enterprise 192-bit mode requires; an existing CA is never converted. A new Post-quantum cryptography page says what CertMate does today: outbound TLS offers the hybrid X25519MLKEM768 key exchange, certificates stay RSA or ECDSA, and the crypto report no longer counts an unrecognised key algorithm as quantum-safe. How urgent a certificate looks now follows the rule that decides when it renews, the HashiCorp Vault backend works in the published image, and Test Connection reports a backend it cannot reach as a failure. v2.56.1 stops anything on screen moving while a page loads, makes every text readable in both themes, and never issues through a DNS account without credentials. v2.57.0 keeps a CA account\'s EAB key out of certbot\'s log, refuses to overwrite or delete a DNS account that certificates renew through, and sends the dashboard to the login page when the session ends. v2.58.0 lets certbot get a certificate from CertMate\'s ACME server, counts the certificates CertMate manages in the inventory, leads a failed issuance with a hint, lets the first-run wizard finish with HTTP-01, and asks before Settings loses unsaved changes or Force renew spends a CA rate limit.',
    date: 'November 2026',
    released: '2026-11-17',
    beforeUpgrading: [
      'If you use Infisical and storage fell back to the local disk, enter the Infisical client ID again: before v2.56.0, saving any setting erased it.',
      'From v2.57.0 creating a DNS account under a name that already has credentials answers 409 DNS_ACCOUNT_EXISTS, and deleting one that certificates renew through answers 409 DNS_ACCOUNT_IN_USE.',
      'From v2.58.0 a complete, encrypted backup from the settings page needs CERTMATE_BACKUP_PASSPHRASE; without it, the page says its backups hold the configuration without credentials or private keys.',
      'The API contract is 2.68: 2.65 with v2.56.0, 2.66 with v2.57.0, and 2.68 with v2.58.0.',
    ],
    href: releaseTag('v2.58.0'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.55.0 - v2.55.2',
    icon: 'fa6-solid:clock',
    title: 'v2.55.0-2.55.2 - CertMate starts again after the night the clocks go back, one domain can hold two certificates, and four fixes to what CertMate writes when something goes wrong halfway',
    description:
      'An instance in a time zone that repeats 02:00 to 03:00 when the clocks go back, such as Europe/Rome or Europe/Zagreb, stopped on 25 October 2026 and would not start again: the renewal check\'s next run never left that hour, an APScheduler bug, and the scheduler read the stored job before replacing it. The renewal checks are scheduled in UTC now, and an affected instance starts again on upgrade with its data as it is. A certificate can be named apart from its domain, so one domain can hold two, a public one and one from a private CA: Name in the create form\'s advanced options, name in the API, --name in the CLI, name= in the SDK and name in the MCP server. It is issued for its domain, its host, and every later action takes the name. Every certificate answer, event, deploy hook and webhook target says where the certificate is served, and a key restricted to domains is judged on a certificate\'s name too. Discovery decides by fingerprint whether a served certificate is one CertMate issued, and an IP certificate is looked for at its address. certmate-sdk and certmate-cli 0.1.6 are on PyPI and Homebrew. v2.55.1 updates libbrotli1, pyasn1 and joserfc in the image, keeps the email given when a local user is created, and records the CA of a certificate that never had one. v2.55.2 keeps the EAB key of a CA account out of the log, stops a restore after 2 GiB in all, replaces a client certificate\'s record whole or not at all, and keeps the audit chain whole after a crash.',
    date: 'November 2026',
    released: '2026-11-06',
    beforeUpgrading: [
      'The renewal checks run in UTC: server certificates between 02:00 and 03:00 UTC, client certificates between 03:00 and 04:00 UTC, whatever the instance\'s time zone. The other daily jobs keep it.',
      'A backup that holds a certificate named apart from its domain must not be restored into an older version.',
      'The API contract is 2.61: host in every certificate answer (2.59), in events, deploy hooks and webhook targets (2.60), and name on create (2.61).',
      'From v2.55.2 one restore writes at most 2 GiB in all; set CERTMATE_RESTORE_MAX_BYTES to restore a larger backup.',
      'From v2.55.2 LETSENCRYPT_EMAIL and CLOUDFLARE_TOKEN are no longer saved to settings.json. If you set one, saved from the interface, and later unset it, the value saved through the interface comes back.',
    ],
    href: releaseTag('v2.55.2'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.53.0 - v2.54.0',
    icon: 'fa6-solid:network-wired',
    title: 'v2.53.0-2.54.0 - certificates for IPv4 addresses, and an ACME server that certifies addresses and checks tls-alpn-01',
    description:
      'Let\'s Encrypt issues a certificate for a public IPv4 address: type the address in the create form\'s domain field, or send it as domain to the API. It is issued over HTTP-01 in the 160-hour shortlived profile, so port 80 of that address must reach CertMate, and it is renewed like any other. The ACME server certifies IPv4 addresses for internal hosts reached by address, with EAB keys that take addresses and networks, and proves names and addresses over tls-alpn-01 as well as http-01 and dns-01, for a client that can answer only on port 443. lego and acme.sh prove both in the interoperability job. Also in these releases: an ACME order that gives an address as a DNS name is refused, the renewal sweep reports a re-registration only when it was saved, and filelock, setuptools and the MCP server\'s lockfile were updated for published advisories.',
    date: 'October 2026',
    released: '2026-10-24',
    beforeUpgrading: [
      'The API contract is 2.58: an IPv4 address on POST /api/certificates/create and ip_address in the answers (2.57), and addresses and networks in the ACME server\'s allowed_identifiers (2.58).',
    ],
    href: releaseTag('v2.54.0'),
  },
  {
    badge: 'security',
    badgeLabel: 'v2.52.0 - v2.52.1',
    icon: 'fa6-solid:shield-halved',
    title: 'v2.52.0-2.52.1 - a trust store without compromised roots, storage credentials kept out of settings.json, the MCP server on npm, and the ACME server announced',
    description:
      'Upgrade for the first: CertMate\'s outbound TLS, ACME to the certificate authority included, trusted a certifi that shipped emSign roots whose intermediate keys were compromised (GHSA-6q48-6c7w-9gw2, critical). certifi moves to 2026.10.19, which removes them. The credential a storage backend needs can be a secret reference, <field>_file or <field>_env, instead of a literal in settings.json. npx certmate-mcp-server runs the MCP server with no checkout, and a new client certificate takes the deployment\'s organisation and unit. v2.52.1 announces the ACME server, in the image since v2.51.1 and off by default: certbot, lego, acme.sh and cert-manager get certificates for internal names from a root of CertMate\'s own, each client held to its names by an EAB key, with 45-day certificates and renewal suggested through ARI. It also updates opentelemetry-api (GHSA-xcq7-p3pf-p88h), authlib, SQLAlchemy and boto3.',
    date: 'October 2026',
    released: '2026-10-23',
    href: releaseTag('v2.52.1'),
  },
  {
    badge: 'security',
    badgeLabel: 'v2.51.1 - v2.51.2',
    icon: 'fa6-solid:lock',
    title: 'v2.51.1-2.51.2 - a security release for an instance not yet set up and for read-only keys, and a pass over the web interface',
    description:
      'From a security review of the ACME server work. While an instance has no first admin and no API_BEARER_TOKEN, it now accepts only the first admin: before, an anonymous caller could restore a backup, migrate storage to a place it named, or have a secret sent to a server it named. Every documented install sets API_BEARER_TOKEN and is never in that state. A viewer no longer sees the dns_providers.multi token or the acme-dns credentials in the settings, a certificate directory inside /static/ is refused, a password reset ends the account\'s other sessions, and the rate limiters are thread-safe. v2.51.2 is a pass over the web interface: controls that did nothing or the wrong thing, a creation drawer and an inventory within reach, a CA dialog that no longer fights the settings form, DNS credentials refilled for every provider, and a first-run screen that stands alone.',
    date: 'October 2026',
    released: '2026-10-19',
    beforeUpgrading: [
      'Restoring or uploading a backup is refused while an instance has no first admin and no API_BEARER_TOKEN: create the first admin, sign in, then restore.',
      'If you handed out read-only keys, rotate the dns_providers.multi credential and the acme-dns username and subdomain: a viewer could read them before.',
      'The API contract is 2.56: a client certificate\'s record gains subject_alt_names.',
    ],
    href: releaseTag('v2.51.2'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.51.0',
    icon: 'fa6-solid:stopwatch',
    title: 'v2.51.0 - a setup wizard that says what credential to create and which DNS providers this instance can use, and a Cloudflare wait of 20 seconds instead of 60',
    description:
      'The setup wizard says, for each DNS provider, what credential to create, from the plugin\'s own documentation or the CertMate documentation, and links to its guide. It asks the instance which providers it can issue with and dims the others, saying why: no working plugin, the extended build, or a derived image. The same answer is in the API, at GET /api/dns/providers. Cloudflare waits 20 seconds for its record instead of 60: on Let\'s Encrypt staging a 10-second wait never failed in 13 issuances, and the old wait was 60 of the 98 seconds a fresh install took to its first certificate. A create refused for a missing email now says where to set the email, instead of pointing at DNS.',
    date: 'October 2026',
    released: '2026-10-18',
    beforeUpgrading: [
      'New Cloudflare certificates wait 20 seconds for the challenge record. A 60 stored by 2.50.2 or earlier becomes 20; any other value stays. If your zone propagates more slowly, raise the Cloudflare propagation wait in Settings > DNS. Certificates issued before keep the wait stored with them until they are issued again.',
      'The API contract is 2.50: GET /api/dns/providers is new.',
    ],
    href: releaseTag('v2.51.0'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.50.0 - v2.50.2',
    icon: 'fa6-solid:list-check',
    title: 'v2.50.0-2.50.2 - paginated certificate lists, a palette that finds any name a certificate covers, a client CA named by its deployment, client certificates that renew with their own country, and an image without pip',
    description:
      'The server and client certificate lists show 25, 50 or 100 rows a page, and the command palette finds a certificate by any of its names, not only the first. The inventory table sorts by its columns and lists every endpoint of a certificate on hover. A deployment can name its client CA, and the country and state of the client certificates it issues, from the environment, with the CERTMATE_CLIENT_CA_ and CERTMATE_CLIENT_CERT_DEFAULT_ variables. From v2.50.1 a client certificate renews with the country and state it was issued with; it used to take the default. Every translated documentation page outside the API reference now matches its English page, and a check keeps it so. v2.50.2 removes pip from the Docker image, which takes 14 vulnerability findings out of it and leaves 2 of the 16 that had a fix; makes the plain log format redact secrets as the JSON one does; and rewrites most of the documentation from the code, with a README that is now a front page.',
    date: 'October 2026',
    released: '2026-10-17',
    beforeUpgrading: [
      'If you run CertMate with the Quick Start docker run command, mount /app/backups as well, for example with -v certmate_backups:/app/backups: a backup written there goes with the container when the container is removed.',
      'From v2.50.1, a client certificate renewed before the upgrade carries the default country and state, and keeps them at its next renewal. Issue a new certificate to give it back the country and state it should have.',
      'From v2.50.1 the API contract is 2.49: a client certificate record (create, renew, list, get) gains country and state.',
      'From v2.50.2 the image has no pip, so docker exec certmate pip install no longer works. Add a DNS plugin or a storage SDK by building an image of your own, as the DNS providers and storage pages of the documentation describe.',
    ],
    href: releaseTag('v2.50.2'),
  },
  {
    badge: 'milestone',
    badgeLabel: 'v2.49.0',
    icon: 'fa6-solid:file-import',
    title: 'v2.49.0 - certificates CertMate did not issue: imported with a CA for their next renewal, or external and replaced by their owner',
    description:
      'A certificate issued elsewhere can be imported without asking any CA: either with a CA configured here for its next renewal, or as an external certificate that no CA here renews. CertMate stores, deploys and watches an external certificate, and its owner replaces it by upload. A name belongs to one certificate: an external certificate and one CertMate renews cannot cover the same name. The API contract moves to 2.48.',
    date: 'October 2026',
    released: '2026-10-15',
    beforeUpgrading: [
      'A create or a reissue naming a CA other than Let\'s Encrypt that is not configured on this instance now answers 400 with the reason, and no job is queued. It used to be accepted and fail later.',
      'The checks before issuance resolve the email the way issuance does: the CA account\'s email, then the global one.',
    ],
    highlight: true,
    href: releaseTag('v2.49.0'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.48.0 - v2.48.6',
    icon: 'fa6-solid:calendar-check',
    title: 'v2.48.0-2.48.6 - when a certificate renews, which kind it is, one form for every date, what a restricted API key can reach, and scripts that run only with the page\'s nonce',
    description:
      'One rule now decides when a certificate renews: CertMate makes the decision, certbot carries it out, and the API says when it will happen, as renews_at. A certificate can ask Let\'s Encrypt for a profile, tlsserver (45 days) or shortlived (160 hours), from the API or the dashboard. The profile is required at issuance and preferred at renewal, so a CA that withdraws a profile cannot leave a certificate to expire. Every date-time in an API answer is ISO 8601 UTC with a Z, which also fixes a dashboard that showed every time shifted by the viewer\'s UTC offset. Audit records made through the API or the dashboard say who acted instead of "system". The API reference is now compared, field by field, with the answers the routes give. v2.48.1 makes a DNS alias on Akamai Edge DNS issue at all, keeps each record of the plain log format on one line, and gives the reason for a failed health check only to a caller with credentials. v2.48.2 applies the allowed_domains of an API key to every name an existing certificate covers, lets one DNS-01 validation at a time run on a challenge record, and installs the image\'s dependencies by hash. v2.48.3 is about the same keys: one restricted to domains no longer reaches client certificates, backups or the inventory configuration, gets only the series about its own domains from /metrics, and an admin key that was restricted acts as an operator. A request is refused for who sent it before it is answered about its body, the Sectigo prevalidated challenge is offered when Sectigo is the default CA (contributed by Quentin Bertrand), and the create panel is out of reach of the keyboard while it is closed. v2.48.4 takes eval and inline script out of the Content-Security-Policy: script-src is the page itself and a nonce made for each response. A key restricted to domains is also refused the settings, the DNS provider accounts and the storage configuration, and the inventory gives it a certificate only when its scope covers every name of it. The certificate dialog and the loading indicator no longer disappear when they are reopened at once. v2.48.5 lets a second recipient be typed into the SMTP To Addresses field, where the comma and the space used to vanish as they were typed, and makes the methods that turn a certificate name into a path or a key ask about the name themselves, as the rest of the application already did. API contract 2.42 in v2.48.0, 2.43 from v2.48.3, 2.44 from v2.48.4.',
    date: 'October 2026',
    released: '2026-10-14',
    beforeUpgrading: [
      'For a 90-day certificate with the default 30-day threshold, renewals happen when they did. A threshold above half a certificate\'s lifetime no longer counts for that certificate, and the CA\'s renewal window (ARI) can now postpone a renewal as well as bring it forward, never past the window\'s end.',
      'Every renewal CertMate decides by time is run with --force-renewal, so certbot\'s own timing no longer takes part.',
      'Date-times in API answers end in Z. If your code appended one itself, stop; on Python 3.9 and 3.10, replace it with +00:00 before fromisoformat(). A certificate\'s expiry_date keeps its old form and is deprecated: read expires_at.',
      'A SIEM rule that keys on an actor of kind "system" will see far fewer records: records made through the API or the dashboard now carry the identity that acted.',
      'From v2.48.1, /health and /health/ready still say that a check failed, and give the reason only to a request with credentials. A monitor that wants the reason sends its token.',
      'From v2.48.2, an API key with allowed_domains acts on an existing certificate only when its scope covers every name the certificate covers. Otherwise it gets 403 DOMAIN_OUT_OF_SCOPE and the certificate is no longer in its list.',
      'From v2.48.2, two certificates that validate at the same DNS-01 record, such as a wildcard and its apex issued separately, do not run together: the second gets 409 DOMAIN_OPERATION_IN_PROGRESS. Issue them one after the other, or retry.',
      'From v2.48.2, requirements.lock carries a hash for every file. If you build on top of it, constrain your extras with requirements.constraints, not with -c requirements.lock.',
      'From v2.48.3, a key with allowed_domains gets 403 on client certificates, backups and the inventory configuration, and only the series about its own domains from /metrics. The Grafana dashboard and the alert rules read the instance totals: scrape with a viewer key that has no allowed_domains.',
      'From v2.48.3, an admin key stored with allowed_domains acts as an operator within its domains. Replace it with an operator key (restricted) or an admin key (unrestricted), whichever you meant.',
      'From v2.48.3, a request with no credentials is answered 401, and one below the role a route needs 403, before its body is validated. Seven routes used to answer such a request 400 about the body.',
      'From v2.48.4, a key with allowed_domains gets 403 on GET /api/settings, GET /api/settings/dns-providers and GET /api/storage/info. The inventory lists a certificate for it only when its scope covers every name of it, and the cache statistics count its own entries.',
      'From v2.48.4, the pages send script-src \'self\' with a nonce made for each response. A proxy that injects a script into the pages has to give it that nonce or serve it as a file. A changed copy of the templates needs nonce="{{ csp_nonce }}" on its inline scripts, and an onclick attribute no longer runs.',
    ],
    href: releaseTag('v2.48.6'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.47.0 - v2.47.1',
    icon: 'fa6-solid:list-check',
    title: 'v2.47.0-2.47.1 - Route 53 with an IAM role, a quieter inventory, and the API\'s answers under test',
    description:
      'A Route 53 account can authenticate with the identity of the machine CertMate runs on (environment, instance profile, task role or web-identity role, optionally assuming another role through STS) instead of stored keys, contributed by Quentin Bertrand. The inventory page hides the certificates a renewal replaced until you ask for them. The SMTP deployment probe no longer loses a mail server\'s greeting behind an outbound proxy. And every route of the API is now called on a real instance in CI and its answer compared with the contract version, which found six defects that no comparison of declarations could see; all are fixed. v2.47.1 changes no CertMate code: the image is rebuilt on the current Debian base, with 54 fewer Trivy findings and no new one, and a release now refuses to ship a base image that has fallen behind. API contract 2.39.',
    date: 'October 2026',
    released: '2026-10-02',
    beforeUpgrading: [
      'Some status codes change for existing conditions: deleting a DNS account that does not exist is 404, not 500; testing a deploy hook that ran is 200, not 404; renewing or revoking a client certificate that does not exist is 404, not 400. The release notes list every change.',
      'CertMate no longer hands certbot an AWS_SESSION_TOKEN inherited from its own environment together with stored Route 53 keys. Use the iam_role mode or long-lived keys.',
      'If you used PUT on the deprecated provider-less DNS account route, look for an account whose provider is null: it holds the credentials that were sent.',
      'Six certificate history fields that were always null are deprecated and will be removed in 3.0.',
    ],
    href: releaseTag('v2.47.1'),
  },
  {
    badge: 'milestone',
    badgeLabel: 'v2.46.0',
    icon: 'fa6-solid:layer-group',
    title: 'v2.46.0 - certbot 5.8, and Azure DNS without a plugin',
    description:
      'The ACME stack moves from certbot 2.10.0 to 5.8.0, and cryptography from 46.0.7 to 50.0.2, which closes the four advisories that could not be fixed on the old stack. Existing certificates renew with nothing to do, and going back to v2.45.2 is possible: both directions were measured with real certbot against Let\'s Encrypt staging. Azure DNS challenges are answered by CertMate\'s own hook through the Azure SDK, with the same service principal and zone configuration, because the certbot-dns-azure plugin has no release for certbot 4 or later. On Python 3.13 and later the probe reports the chain a server sends, where it reported none. API contract 2.34.',
    date: 'October 2026',
    released: '2026-10-01',
    beforeUpgrading: [
      'certbot 5 needs Python 3.10 or later. If you install CertMate yourself, install from requirements.lock. Docker and Helm users have nothing to do.',
      'The Azure hook was run against the real Azure SDK and through real certbot, not against a live Azure zone. If you issue through Azure DNS and anything looks wrong after upgrading, open an issue.',
    ],
    highlight: true,
    href: releaseTag('v2.46.0'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.45.0 - v2.45.2',
    icon: 'fa6-solid:cloud-arrow-up',
    title: 'v2.45.0-2.45.2 - webhook deploy targets, tags and notes, an Infisical backend that runs, and Azure DNS back',
    description:
      'A new deploy target hands a renewed certificate to an HTTPS endpoint you name, with a JSON payload you write. The private key is sent only if the payload names it and you confirm the destination host; the server is always verified, and loopback, link-local and cloud-metadata addresses are never a destination. Certificates get tags and a free-text note, which the dashboard filters and searches. The Infisical storage backend, which could not run in any earlier release, now does. v2.45.1 stops refusing API tokens generated the way the documentation says, which could keep the service from starting, and records a failed deploy batch as failed. v2.45.2 fixes Azure DNS, which from v2.26.1 to v2.45.1 could neither issue nor renew, and Deploy Now no longer runs the same deploy again when the maintenance window opens. API contract 2.34.',
    date: 'October 2026',
    released: '2026-10-01',
    beforeUpgrading: [
      'If you use Azure DNS and ran any release from v2.26.1 to v2.45.1, check the certificates closest to expiry first: their renewals failed.',
      'The Kubernetes Secret target no longer follows redirects, and the Vault backend refuses a redirect to another host.',
      'From v2.45.1 a token that repeats a long part of itself, such as a 16-character unit written twice, is refused, and a refused API_BEARER_TOKEN stops the service from starting. The release notes give a one-line check to run before upgrading.',
    ],
    href: releaseTag('v2.45.2'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.44.0',
    icon: 'fa6-solid:users-gear',
    title: 'v2.44.0 - CA accounts you can manage, and the email the CA is told',
    description:
      'CA accounts get a real place in Settings: add, edit and delete them, choose a default for each CA and a global default, with secrets masked and kept when you edit an account without retyping them. Thanks to Quentin Bertrand for the feature this release is built around. The issuance form offers only the CAs and accounts that can issue. The email typed into a CA account is now the email the CA is given; before, certbot always received the global one. PyJWT is locked at 2.15.1 for GHSA-42vr-xj54-vc7v. API contract 2.32.',
    date: 'September 2026',
    released: '2026-09-30',
    beforeUpgrading: [
      'New certificates register with the selected CA account\'s email, and with the global email only when the account has none. An ACME account certbot already registered is not changed.',
      'On the first start, unused flat copies of CA credentials kept beside an accounts block are removed from settings.json, after a backup. What CertMate uses does not change.',
      'New CA account names are limited to letters, digits, dot, underscore and hyphen. Existing accounts keep their names.',
    ],
    href: releaseTag('v2.44.0'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.43.0',
    icon: 'fa6-solid:box-open',
    title: 'v2.43.0 - install it where you already are',
    description:
      'A packaging release, with no change to the application code. CertMate can be installed with a production Docker Compose bundle, a systemd installer for Debian, Ubuntu and RHEL-family servers, a Podman Quadlet unit, a Portainer stack, cloud-init user data, Helm with Argo CD or Flux, and an Ansible role. Every path was run end to end on its real platform before it was documented. The image is also published to GHCR, and the Helm chart is listed on Artifact Hub. API contract 2.32.',
    date: 'September 2026',
    released: '2026-09-30',
    beforeUpgrading: [
      'If you installed on bare metal with the repository\'s systemd unit, replace it: it could not issue with file-based DNS providers such as Cloudflare. The new unit listens on 127.0.0.1:8000 by default; set CERTMATE_BIND to listen on every interface as before.',
    ],
    href: releaseTag('v2.43.0'),
  },
  {
    badge: 'fix',
    badgeLabel: 'v2.42.0',
    icon: 'fa6-solid:rotate',
    title: 'v2.42.0 - a renewal that uses today\'s settings',
    description:
      'A renewal now answers its challenge with the settings of today, not those of the day the certificate was issued: the DNS propagation wait, the HTTP-01 webroot and the custom-script hook paths. Also fixed: an HTTP-01 certificate with an alias that could never renew, a CSR-only certificate whose renewal was recorded as a new certificate, a certbot plugin check that an unrelated AWS profile could fail, and an audit chain that two processes starting together could fork. API contract 2.32.',
    date: 'September 2026',
    released: '2026-09-30',
    beforeUpgrading: [
      'Raising a provider\'s wait in Settings now reaches existing certificates from their next renewal, including the Akamai Edge DNS move from 90 to 180 seconds.',
      'Moving a custom-script hook needs only its new path in Settings; reissuing is no longer necessary.',
    ],
    href: releaseTag('v2.42.0'),
  },
  {
    badge: 'security',
    badgeLabel: 'v2.41.0',
    icon: 'fa6-solid:shield-halved',
    title: 'v2.41.0 - setup that closes, tests that need the right role',
    description:
      'A security release. Reports sent to the project in private were re-verified against the current code: four were already fixed, and the rest are fixed here, together with a regression in the login redirect check that v2.36.0 introduced. The advisories are published on the repository\'s Security page, crediting their reporters. Setup mode now ends with the first admin and, until then, refuses what would outlive it; the connection tests for storage backends and CA providers require admin. Akamai Edge DNS waits 180 seconds by default, and the wait can be edited in Settings. API contract 2.32.',
    date: 'September 2026',
    released: '2026-09-29',
    beforeUpgrading: [
      'Creating the first admin also enables local login and closes setup mode. A script that calls POST /api/auth/config afterwards gets 401.',
      'Until setup closes, deploy-hook changes, downloads and backup creation answer 409.',
      'If an instance of yours was reachable while still in setup mode, look at its deploy hooks and API keys.',
      'The Test connection buttons for storage backends and CA providers require admin; an operator gets 403.',
    ],
    href: releaseTag('v2.41.0'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.40.0',
    icon: 'fa6-solid:key',
    title: 'v2.40.0 - what the settings say, and the certificate that lost its key',
    description:
      'Settings and actions that did less than they said: a renewal threshold above 30 days now renews when it says, Edit & Reissue keeps the deployment configuration and the CA account the certificate was issued under, dashboard actions no longer announce every event twice, a backup restored into another directory renews, and batch create uses the DNS account it names. A certificate with no private key anywhere, which is what restoring a share-safe backup leaves, now has a name, a place on the dashboard and one action, Reissue all, that repairs them at a measured pace. Also new, all contributed by Quentin Bertrand: Sectigo prevalidated authorizations, AWS IAM roles for the S3 and Secrets Manager storage backends, and extra volumes in the Helm chart. API contract 2.29.',
    date: 'September 2026',
    released: '2026-09-29',
    beforeUpgrading: [
      'If your renewal threshold is above 30 days, expect renewals to start earlier after the upgrade: at most early_renewals_per_sweep a night (default 10), and never for a certificate issued less than 7 days ago.',
      'From v2.36.0 to v2.39.0, actions started from the dashboard published each event twice, so deploy hooks, webhooks and notifications ran twice.',
    ],
    href: releaseTag('v2.40.0'),
  },
  {
    badge: 'fix',
    badgeLabel: 'v2.39.0',
    icon: 'fa6-solid:clock-rotate-left',
    title: 'v2.39.0 - the renewal the CA asked for',
    description:
      'v2.36.0 taught the renewal sweep to ask the CA when to renew, through ACME Renewal Information (RFC 9773), and then handed the answer to certbot without forcing it, so a CA asking for an early replacement was answered "not yet due" until 30 days were left. A renewal the CA asks for is now forced through. The certificate panel shows the CA\'s renewal window and the instant CertMate will act, and the API returns the same as renewal_info. The whole path is checked against Let\'s Encrypt staging in every release. API contract 2.23.',
    date: 'September 2026',
    released: '2026-09-27',
    beforeUpgrading: [
      'If a CA announced an early replacement while you ran v2.36.0 to v2.38.0, those certificates were renewed on the ordinary threshold. Nothing needs doing: the next sweep asks again.',
      'step-ca does not publish a renewal window yet; on a private step-ca the threshold decides alone.',
    ],
    href: releaseTag('v2.39.0'),
  },
  {
    badge: 'fix',
    badgeLabel: 'v2.38.0',
    icon: 'fa6-solid:link-slash',
    title: 'v2.38.0 - things that were true somewhere else',
    description:
      'Four changes of one shape: a true statement existed, and something else was doing the opposite. Renaming a notification webhook deleted its saved URL while the save answered 200; webhooks now carry an id, and that is what their secrets are matched by. The activity feed documented newest first and showed the oldest first; it now opens on the newest. The README stated the number of DNS providers three different ways, and Google\'s AI summary repeated the worst; it is written once now. And custom-script, the way to use a DNS provider that has no plugin, has a guide instead of an issue comment. API contract 2.22.',
    date: 'September 2026',
    released: '2026-09-27',
    beforeUpgrading: [
      'GET /api/activity and GET /api/web/audit-logs answer newest first. A script that assumes the oldest row comes first needs reversing.',
      'Each webhook in GET /api/notifications/config has an id. Echo it back unchanged when you save.',
    ],
    href: releaseTag('v2.38.0'),
  },
  {
    badge: 'fix',
    badgeLabel: 'v2.37.0',
    icon: 'fa6-solid:magnifying-glass',
    title: 'v2.37.0 - what a walk through it turned up',
    description:
      'No new capability, and a good deal corrected. Six of its seven changes came from walking through a running instance and from three issues opened by a user: a failed renewal can no longer be filtered out of your notifications, Renew and Reissue return immediately instead of holding the connection open for the whole issuance, a saved webhook shows the origin of its URL beside the masked field, inventory counters are neutral at zero, dates are written one way everywhere, and "0 days left" no longer means both hours-to-go and already-expired. API contract 2.20.',
    date: 'September 2026',
    released: '2026-09-26',
    beforeUpgrading: [
      'certificate_failed now bypasses the notification event filter and has no checkbox. If you had ticked any event, you will start receiving renewal-failure notifications you were not receiving before.',
      'GET /api/notifications/config carries a new url_hint field per webhook: the origin of the saved URL. It is derived on read and ignored on write.',
      'Known and not yet fixed: renaming a webhook deletes its saved URL and the save answers 200. Re-enter the URL in the same save.',
    ],
    href: releaseTag('v2.37.0'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.36.0',
    icon: 'fa6-solid:clipboard-check',
    title: 'v2.36.0 - the reasons, checked',
    description:
      'Largely what happened when the written reasons behind the defensive code were read back against the code itself: several were not true, and two of the untrue ones were defects. Alongside that, renewal timing the CA can move (RFC 9773 ARI, which can only bring a renewal forward), probes that work from behind an HTTP proxy, Google Chat notifications contributed from outside, webhooks that can carry the certificate itself, and the dashboard header folded into the topbar. API contract 2.19.',
    date: 'September 2026',
    released: '2026-09-25',
    beforeUpgrading: [
      'A renewal can now start earlier than your threshold when the CA says so. The configured threshold remains the backstop: ARI is consulted after it declines, never before.',
      'modules/core/factory.py moved to modules/factory.py.',
      'The login no longer reveals whether a username exists.',
    ],
    href: releaseTag('v2.36.0'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.35.0',
    icon: 'fa6-solid:scale-balanced',
    title: 'v2.35.0 - what it said, and what it did',
    description:
      'Mostly CertMate made to do what its pages, forms and comments already said, plus native Sectigo ACME support contributed from outside. DigiCert\'s regional directory is used when you enter one. The audit log can be searched by operation, resource, user and status, a signed checkpoint is written on a clean shutdown, and the weekly digest is an audit entry. The certificates table says which CA issued each certificate, deploy hooks can run on revoked, a CSR-only certificate can rotate its key through reissue, and CertMate can be told which DNS resolvers to use. API contract 2.14.',
    date: 'September 2026',
    released: '2026-09-24',
    beforeUpgrading: [
      'A request for a CA that is not configured now fails with 400 naming the CA, instead of being issued by another one.',
      'CERTMATE_CERT_DIR now moves the storage layer too, unless certificate_storage.cert_dir is set.',
      'ACME directory URLs must be https.',
    ],
    highlight: true,
    href: releaseTag('v2.35.0'),
  },
  {
    badge: 'milestone',
    badgeLabel: 'v2.34.0',
    icon: 'fa6-solid:heart-pulse',
    title: 'v2.34.0 - CertMate watches the name, not only the certificate',
    description:
      'The largest surface change since 2.24, and one rule throughout: a check that cannot answer must say so. Domain registration expiry comes from RDAP, or WHOIS where a TLD has no RDAP, and a registry that does not publish a date gets none invented. Seven daily checks look at the name rather than the certificate: SPF, DMARC and MX, DNS blocklists, HSTS, the protective headers, and what a response discloses, with an opt-in eighth for hosts that still accept TLS 1.0 or 1.1. A blocklist that refuses the query is not read as clean: each list must prove it answers before it is trusted, and a check nobody could answer is unknown, never a pass. The TLS probe now verifies whether a served certificate was revoked, over OCSP or CRL, instead of assuming it was not; CAA records can be read before an order; certificate expiry warnings, which were never actually sent, now are; and a lapsing domain registration gets warnings of its own. API contract 2.11.',
    date: 'September 2026',
    released: '2026-09-23',
    href: releaseTag('v2.34.0'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.33.0',
    icon: 'fa6-solid:id-card',
    title: 'v2.33.0 - the client CA is yours, and four answers stop being reassuring',
    description:
      'One new capability and four fixes to answers the API gave with more confidence than it had. The private CA that signs client certificates now takes its subject from client_ca_subject in settings, validated before anything is generated, and POST /api/client-certs/ca/reset rebuilds it: the old CA is set aside, the client certificates it signed are deleted, server certificates are untouched, and the reset is audited. That endpoint moves the API contract to 2.3. The fixes: four resources answered a missing credential with a 401 whose body was a certificate object of nulls and no error or code; the storage health check reported healthy when it could not read the backend at all, and now says unknown; every remote storage backend answered "not there" to a timeout or an expired credential, the shape that gets a present certificate re-issued, and now distinguishes absent from could-not-tell; and an unreadable API_BEARER_TOKEN_FILE now says so instead of leaving every request at 401 in silence. Thirty-three undocumented endpoints are in docs/api.md, and release notes now have one file per version.',
    date: 'September 2026',
    released: '2026-09-16',
    href: releaseTag('v2.33.0'),
  },
  {
    badge: 'fix',
    badgeLabel: 'v2.32.0 - v2.32.2',
    icon: 'fa6-solid:key',
    title: 'v2.32.0-2.32.2 - mechanisms that were published and did nothing, and two things the dashboard said that were not true',
    description:
      'A minor release and two patches, all from the same audit, and all one shape: a mechanism that existed, reviewed well, and had no effect. v2.32.0 fixed eleven of them, including shutdown handlers nobody called, a lock that excluded nobody, a status nothing ever assigned, a webhook that will never work being retried three times anyway, and an activity page that read 827 KiB to show 100 lines; async issuance now refuses work it will not reach rather than accepting it, and the four state directories are configurable. v2.32.1 is the one to read if you manage several domains: normalising a domain entry was filling in the DNS provider from the global default and two callers were persisting it, so changing the global provider had stopped reaching any existing domain. v2.32.2 corrects two things CertMate reported about a certificate already in place. A certificate whose private key was missing was reported as healthy, because the only code that inspected the key ran on a path no real installation takes; and a certificate with under a day of life left was shown as Expired, because the remaining life was a whole number of days that rounds down, which on a private CA issuing 24-hour certificates was every certificate it had.',
    date: 'September 2026',
    released: '2026-09-16',
    href: releaseTag('v2.32.2'),
  },
  {
    badge: 'fix',
    badgeLabel: 'v2.31.0',
    icon: 'fa6-solid:wrench',
    title: 'v2.31.0 - one error shape, five metrics nobody was writing, and a private key parsed on every read',
    description:
      'Nine changes from a twenty-category audit, one of them breaking for API clients. Five Prometheus metrics were declared and exported and never written by anything. A certificate read was re-validating its private key every time, which on RSA-2048 is about 52 ms per domain on every listing, every metrics scrape and every renewal sweep; the answer is now remembered against the bytes of both files, so any change re-checks it. A shutdown says what it could not deliver instead of dropping it quietly, and an expiry that cannot be read is no longer reported as an expired certificate.',
    date: 'September 2026',
    released: '2026-09-09',
    beforeUpgrading: [
      'The code field in an error body is now always a string. Failures raised by the HTTP layer used to answer with the status number instead, so one API answered in two types under one field name.',
    ],
    href: releaseTag('v2.31.0'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.30.0',
    icon: 'fa6-solid:user-lock',
    title: 'v2.30.0 - credentials that can live somewhere else, and a build that is the same twice',
    description:
      'A large release: 35 changes, three of them from bug reports. DNS provider credentials and other secrets can now name where they live instead of being stored in settings.json, read from a file or an environment variable at the moment they are used, which is what lets an instance take its secrets from a mounted secret or an orchestrator rather than holding them. The image installs the same set of packages twice running, which it did not before: a dependency bump that was not accompanied by a regenerated lock never reached the image at all. Several of the rest close gaps that no test had ever failed on.',
    date: 'September 2026',
    released: '2026-09-08',
    href: releaseTag('v2.30.0'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.29.0',
    icon: 'fa6-solid:shield-halved',
    title: 'v2.29.0 - certificates whose private key never reaches CertMate, and deploy hooks that can wait',
    description:
      'Two capabilities, both asked for. A certificate can now be issued and renewed from a certificate signing request you supply, so the private key is generated on the appliance or the HSM that will serve it and never travels to CertMate at all; CertMate holds no key it cannot be asked for. Deploy hooks can wait for a maintenance window instead of firing the moment a certificate is renewed, with GET /api/deploy/pending to see what is queued. Five defects went with them, including one that deleted every deploy target when deploy hooks were saved.',
    date: 'September 2026',
    released: '2026-09-08',
    href: releaseTag('v2.29.0'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.28.0',
    icon: 'fa6-solid:pen-to-square',
    title: 'v2.28.0 - two silent failures, and two things you can now do without curl',
    description:
      'Four of the six changes came from user reports. Adopting a discovered certificate ran no deploy hook and said nothing about it, so an adopted certificate was never actually installed anywhere. The inventory could not forget anything, and now DELETE /api/inventory/<fingerprint> removes an entry. SESSION_TIMEOUT_HOURS was configured and never reached the browser, so sessions did not expire when they were told to. SAN entry is a chip editor rather than a comma-separated string, and a wildcard certificate probe host is settable from the interface.',
    date: 'September 2026',
    released: '2026-09-07',
    href: releaseTag('v2.28.0'),
  },
  {
    badge: 'security',
    badgeLabel: 'v2.27.0 - v2.27.1',
    icon: 'fa6-solid:box-archive',
    title: 'v2.27.0-2.27.1 - backups you can actually restore from',
    description:
      'The theme is the case where you have lost the machine, not the case where everything is working. Automatic backups could not restore the instance: they carried the certificates and not the state around them, so a restore produced a node that held keys and knew nothing about them. Six fixes follow in v2.27.1, four of which an operator could hit without ever seeing an error: a certificate with no private key was reported as healthy, configuring a second DNS provider deleted the first, single sign-on could fail permanently after an identity provider changed its keys, and adding an API_BEARER_TOKEN to an existing install locked the operator out. The backup list now says which archives carry private keys, so a share-safe copy can be told from one that must not leave the box.',
    date: 'September 2026',
    released: '2026-09-07',
    href: releaseTag('v2.27.1'),
  },
  {
    badge: 'security',
    badgeLabel: 'v2.26.2 - v2.26.3',
    icon: 'fa6-solid:shield-halved',
    title: 'v2.26.2–2.26.3: a security-hardening batch, and renewals that no longer arrive all at once',
    description:
      'A patch line that changes nothing in normal operation and a great deal in the edge and failure cases it targets. The batch came out of a draconian internal audit, each defect reproduced against the shipped code and then again against the fix. Authentication now fails closed: an instance that cannot read its own credentials refuses to serve rather than coming up open. Backup and restore stop both losing and leaking the secrets they exist to protect: an interrupted restore no longer leaves a new certificate beside a truncated private key, a share-safe backup\'s masked secrets are put back by identity rather than by position, and the webhook URL (itself a credential for some destinations) is masked and cannot cross-leak between entries. The private CA refuses to sign with a key that does not match the certificate it presents, and will not regenerate over a half-present CA and strand everything issued under the original. Issuance and renewal write their four PEM files as a unit, closing a window where a new certificate could sit beside the previous private key, and a renewal that finds a certificate not yet due now reconciles a backend copy an earlier failed store had stranded, rather than returning early and booking the domain as done for ever. Webhook delivery re-checks the SSRF guard on every redirect hop and strips credentials when a redirect crosses to a different host, and a failed deploy hook can no longer be silenced by an event filter. DNS account selection resolves the account you actually configured instead of an empty placeholder left by first-run migration. Then v2.26.3 de-synchronised the renewal schedule itself: the sweeps ran on a fixed 02:00 / 03:00 cron, so every install contacted its ACME certificate authority at the same wall-clock second; they now jitter across a window, which is what Let\'s Encrypt asks integrators to do.',
    date: 'August 2026',
    released: '2026-09-01',
    href: releaseTag('v2.26.3'),
  },
  {
    badge: 'security',
    badgeLabel: 'v2.26.0',
    icon: 'fa6-solid:key',
    title: 'v2.26.0: the renewal path held to the standard of the issuance path, and two features',
    description:
      'Read this first if you have ever shared a backup. Every archive CertMate made before this release with the default setting (include_secrets=false, which is every automatic backup) contains the private key of every certificate, although its manifest said secrets_masked: true and the interface called it share-safe; archives made by v2.22.0 or later also contain the private CA key and every client-certificate key. Encrypted .zip.enc archives are the exception. If you shared one believing it harmless, list what it holds (unzip -l) and treat every key you find as exposed. From this release a share-safe backup carries no key material, says so in its manifest, and the restore refuses to lay a key-less archive over an instance that already holds certificates; disaster recovery is a deliberate include_secrets=true archive with a passphrase. The rest of the release is a set of defects with one shape: the renewal, restore and logout paths had each been checked by analogy with the path beside them. Certificates from a private ACME CA could not renew (issuance passed the trust bundle, renewal never did); a corrupt metadata file was overwritten with an empty one; the settings lock protected a snapshot rather than the file, so concurrent writes were rolled back during a long issuance; the automatic restore installed masked archives as credentials; unchecking SSO on an SSO-only instance reopened setup mode; the four PEM files could be published half-new, half-old, and never repaired. All fixed, each with a test that failed before. Two features: generic webhooks gain a payload template with placeholders, a method, first-class authentication, a timeout and a preview; and the OIDC logout now reaches the identity provider. The 2026-08-18 audit confirmed 43 findings; this release closes 16, and the 27 that remain are listed with their verified severities in certmate#591.',
    date: 'August 2026',
    released: '2026-08-21',
    highlight: true,
    href: releaseTag('v2.26.0'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.25.x',
    icon: 'fa6-solid:download',
    title: 'v2.25.0–2.25.4: certificates a host can pull, and a Helm chart',
    description:
      'Deploying a certificate to another machine has usually meant the certificate manager reaching out to it, which means it holds credentials for every host it deploys to. Two users asked for the inverse from opposite directions, and it is now a supported path: certmate cert download fetches one file at a time, so a deploy script puts each file exactly where it belongs instead of unpacking an archive. Files are created with owner-only permissions at the moment of creation, never adjusted afterwards, so a private key is never briefly readable by other users on the machine. Paired with an API key scoped to a single domain, a target host holds one narrow credential for itself and pulls on a timer: no inbound access to the host, and no credentials for that host on the CertMate server. The certificate, chain and fullchain are readable by a viewer key; anything carrying key material requires operator. The download API also gained the legacy PKCS#1 key inline, so an automation that needs both the bundle and the traditional key makes one call instead of staging a key through a file on disk. v2.25.1 added a Helm chart, published to GHCR on every release, that encodes what CertMate is rather than emitting generic templates: it renders exactly one replica and refuses to render more, because the scheduler runs in the web process and a second replica would renew the same certificates twice against the same volume. Two patch releases followed. v2.25.3 is a security fix: CertMate moved to bcrypt several releases ago but never rewrote the hashes it already had, so an account created before that change kept a salted SHA-256 for ever, which is fast and brute-forceable at GPU speed from a leaked settings.json. The hash is now re-derived on the next successful login, once, with nothing for an operator to do, and the write is a compare-and-set so an administrator resetting a password still wins. v2.25.2 fixed things that were never tested and therefore never worked: an image built with the advertised minimal requirements crash-looped on boot and had for months, four calls to Akamai EdgeDNS had no timeout inside the certbot hook, a dependency pin was not pinning anything because a plugin pulled a fork of the same package, and a quadratic blowup in the routine that redacts secrets from logs burned 21.6 seconds of CPU on 480 KB of hostile input, now 36 milliseconds. v2.25.4 repaired two certificate authorities that could not issue at all: the DigiCert endpoint CertMate used stopped existing in February, when DigiCert retired the legacy CertCentral ACME service, and the Google Trust Services staging endpoint served a certificate issued for another name, so no ACME client would complete the handshake. It also shipped the Infomaniak plugin, which had been advertised as supported since the provider was added and was never actually installed in any published image. Alongside those, the documented build recipe for the AWS and GCP dependency sets was moving certbot off the version the whole stack is pinned to, in a build that reported success, and the Python version the README told you to install could not install the project at all.',
    date: 'August 2026',
    released: '2026-08-11',
    highlight: true,
    href: releaseTag('v2.25.4'),
  },
  {
    badge: 'fix',
    badgeLabel: 'v2.24.1 - v2.24.2',
    icon: 'fa6-solid:wrench',
    title: 'Two DNS providers that had never worked, and three interface faults',
    description:
      'ACME-DNS and Google Cloud DNS-01 issuance had never succeeded in any CertMate release. Both were advertised, documented and present in the settings UI, and both failed on every request: the bundled ACME-DNS plugin implements no credentials-file option at all, and certbot-dns-google expects the service-account JSON itself where CertMate was handing it an ini. Anyone who tried either and concluded they had misconfigured something had not. ACME-DNS is now driven by CertMate\'s own DNS hook with no plugin, and the Google fix was verified against a live Cloud DNS zone. Alongside them: settings could not be saved at all unless the selected CA had an email address, closing an edit left the certificate drawer stuck on the previous certificate, and a certificate being issued vanished from the list on page refresh while the server was still working on it - now the dashboard asks the server what is in flight and re-attaches, which also shows it in a session opened in another browser.',
    date: 'July 2026',
    released: '2026-08-02',
    href: releaseTag('v2.24.2'),
  },
  {
    badge: 'milestone',
    badgeLabel: 'v2.24.0',
    icon: 'fa6-solid:boxes-stacked',
    title: 'v2.24.0: certificate discovery and inventory, and the integrations around it',
    description:
      'CertMate\'s largest feature line to date turns it from a certificate issuer into an inventory of what is actually deployed. A deep TLS probe reads the full served certificate at any host:port (the complete SAN list, serial, SHA-256 fingerprint, issuer DN, key and signature algorithm, and served chain), behind an SSRF guard that resolves the target first, refuses private/loopback/CGNAT ranges, and pins the resolved IP so a DNS rebind cannot redirect the handshake inward. A fingerprint-keyed SQLite inventory records every certificate CertMate has seen, whether it issued it or merely observed it; scheduled endpoint probing and crt.sh Certificate Transparency monitoring populate it, surfacing shadow issuance and certificates that were renewed but never deployed. An /inventory dashboard groups issued against discovered with an expiry forecast across everything, one-click adoption of a discovered certificate into managed renewal, and a cryptographic-readiness report that classifies every key and signature (weak, acceptable, modern; and flags everything classically quantum-vulnerable) and exports as JSON, CSV or a print-friendly page. Around it: PKCS#12 (.pfx) export for client certificates, a typed Kubernetes-Secret deploy target that writes renewed certs into a kubernetes.io/tls Secret via Server-Side Apply, and a SIEM audit sink that streams the signed audit trail as syslog (RFC 5424), CEF or HTTP/JSON with credentials redacted and a dead collector unable to block a certificate operation. Everything new is opt-in.',
    date: 'July 2026',
    released: '2026-07-29',
    highlight: true,
    href: releaseTag('v2.24.0'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.23.0',
    icon: 'fa6-solid:box-archive',
    title: 'v2.23.0: audit retention (archiving and pruning the tamper-evident chain, on the record)',
    description:
      'The last open half of the audit design: an operator can archive and remove an old prefix of the tamper-evident audit chain. Retention on a tamper-evident record is a policy question, not a disk one: you cannot make deletion impossible on a file the operator owns, but you can make it non-deniable. python -m modules.core.audit_prune removes a prefix that has already been exported and independently verified; without --yes it is a dry run, and it refuses more than it accepts (the archive must verify, be signed by this instance, start exactly where the chain starts, and agree with it hash-for-hash, and it will not empty the chain). The deletion is recorded in the chain that survives it (an archive entry naming the sequence range, the entry count, the head hash and the archive\'s SHA-256), and the remainder verifies from a signed anchor, so a chain that was merely truncated cannot be passed off as a pruned one. Deliberately CLI-only, with CertMate stopped: an authenticated endpoint that deletes audit history is exactly what someone who has just compromised an administrator account would want.',
    date: 'July 2026',
    released: '2026-07-22',
    href: releaseTag('v2.23.0'),
  },
  {
    badge: 'security',
    badgeLabel: 'v2.22.0',
    icon: 'fa6-solid:clipboard-check',
    title: 'v2.22.0–2.22.1: the audit release (silent failures made loud, and third-party-verifiable evidence)',
    description:
      'A 360-degree read-only audit produced 25 findings, all fixed here, plus three follow-up audit-chain defects in v2.22.1. The common thread: almost every defect failed silently or reported the opposite of what happened. The unified backup was silently omitting the private CA key, every client certificate, the CRL and the audit chain: a documented restore came back unable to issue or revoke a single client certificate; it now carries and restores all of it, written 0600. A restored backup renews again (certbot lineage symlinks are rebuilt at restore and at the top of every renewal). A failed unattended renewal now actually sends its alert. Deleting a certificate now removes it from the external storage backend too, not just locally. Secrets are fully masked in the viewer-readable settings API. API-key expiry is validated and compared as a date rather than sorted as a string. The rate limiter can no longer be reset by varying the bearer token. And the audit trail itself gained a signed, third-party-verifiable export bundle with streaming verification, an incremental export slice that verifies instead of accusing you of tampering, and a rotated human-readable log, while the tamper-evident chain is emphatically not rotated.',
    date: 'July 2026',
    released: '2026-07-21',
    href: releaseTag('v2.22.0'),
  },
  {
    badge: 'security',
    badgeLabel: 'v2.21.4',
    icon: 'fa6-solid:user-lock',
    title: 'v2.21.4: memory-hard password fallback, login open-redirect fix, and a first-run lockout fix',
    description:
      'Two security fixes and one onboarding fix, surfaced by a triage of the project\'s open code-scanning alerts and a reported first-run lockout; the auth changes went through two adversarial review passes. When bcrypt is unavailable the password-hashing fallback no longer stores or verifies passwords with fast, GPU-parallelizable SHA-256: it uses hashlib.scrypt, a memory-hard KDF from the standard library, with the stored parameters bounds-checked so a corrupted settings file cannot turn every login into expensive work; passwords hashed under the old sha256:salt:hash fallback still verify after upgrade. The login page\'s safeNextUrl() now rejects the backslash open-redirect variant /\\host (which browsers normalize to //host), closing a ?next= link that bounced users off-site after they authenticated. And the Docker quick-start no longer locks new operators out: setting the documented API_BEARER_TOKEN used to push the instance past setup mode, so the create-admin form never rendered and, with local auth off, the login page refused local logins ("Local auth disabled"), even though the token itself could still create the first admin over the API. A bearer-only instance now re-surfaces that form and authenticates its two bootstrap calls with the operator\'s own token, while the world-open gate hardened in v2.21.1 is left byte-for-byte unchanged. The base image is also rebuilt on a current python:3.12-slim-trixie digest and every GitHub Action is now SHA-pinned.',
    date: 'July 2026',
    released: '2026-07-20',
    href: releaseTag('v2.21.4'),
  },
  {
    badge: 'fix',
    badgeLabel: 'v2.21.3',
    icon: 'fa6-solid:wrench',
    title: 'v2.21.3: wildcard deployment status + rootless-podman / arbitrary-UID support',
    description:
      'Two fixes from real-world reports. Wildcard certificates no longer show a permanent false "wrong certificate" error: a wildcard does not cover its own apex (RFC 6125), so probing *.example.com at example.com mismatched on every wildcard. A wildcard without an explicit deployment host now reports a neutral "Not Verifiable"; an optional per-certificate deployment_host points the probe at a covered name; and every result carries a diagnostic mismatch_reason with the host that was probed and what did not match. Separately, rootless podman and arbitrary-UID runtimes (OpenShift) are now supported: the image\'s writable trees are group-0 owned and group-writable, so CertMate runs as any UID in group 0 with no host-side chown, while every secret stays owner-only 0600.',
    date: 'July 2026',
    released: '2026-07-07',
    highlight: true,
    href: releaseTag('v2.21.3'),
  },
  {
    badge: 'security',
    badgeLabel: 'v2.21.2',
    icon: 'fa6-solid:shield-halved',
    title: 'v2.21.2: client-certificate lifecycle, private CA and CRL correctness',
    description:
      'The next-layer audit after v2.21.1 swept client certificates, the private CA, CRL distribution and the deployment-status cache; every defect was reproduced before it was fixed. Scheduled renewal no longer re-renews a superseded certificate forever; the TLS and client-certificate renewal jobs no longer share one lock (mTLS certificates could quietly expire unrenewed); the CA private key is written atomically at mode 0600; CRL regeneration preserves each certificate\'s real revocation date and reason and a stale CRL is regenerated on read; the CA signer no longer trusts CSR extensions, so a CSR asking for BasicConstraints(ca=True) can no longer mint a CA-capable certificate; and the deployment-status cache is evicted on issuance/renewal so the dashboard can no longer show a stale "deployed and matching" verdict.',
    date: 'July 2026',
    released: '2026-07-07',
    href: releaseTag('v2.21.2'),
  },
  {
    badge: 'security',
    badgeLabel: 'v2.21.1',
    icon: 'fa6-solid:lock',
    title: 'v2.21.1: critical OIDC/SSO auth-bypass fix, and truth in reporting',
    description:
      'One theme: every path that could report success while silently not doing the thing now tells the truth, found by a full-project adversarial review. The headline fix is a pre-existing critical vulnerability: OIDC/SSO-only deployments were world-open. On an SSO-only box, setup mode never turned off, so every gated endpoint (read settings, download private keys, issue and delete certificates) was served to anonymous callers as admin; setup mode now also closes once OIDC is fully configured. Alongside it: renewal no-op detection was dead code in production (a --quiet flag routed the sentinel text to /dev/null) and is now artifact-based; audit-verify now fails closed on unreadable integrity evidence instead of answering "absent"; and four DNS providers (Porkbun, Vultr, ArvanCloud, Dynu) were silently broken and are now guarded by a credential-key contract test so a dead provider can no longer pass CI.',
    date: 'July 2026',
    released: '2026-07-07',
    highlight: true,
    href: releaseTag('v2.21.1'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.21.0',
    icon: 'fa6-solid:terminal',
    title: 'v2.21.0: terminal SDK + CLI',
    description:
      'First-class terminal clients for the CertMate API, both on PyPI. certmate-sdk (from certmate import Client) wraps the same /api surface the MCP server drives and stays light: httpx only, no server or certbot. certmate-cli builds on it: certmate cert create/ls/info/renew/reissue/rm, dns, backup, deploy run, audit verify and health, rendering tables, with --wait to poll an async issuance and a client-side --dry-run that validates the domain and preflights the DNS provider without issuing anything. A Swagger contract test keeps the SDK in lockstep with the API. The release also fixes an audit-verify false alarm: a brand-new instance that has audited nothing (no chain file yet) now returns state=absent instead of the 409 that looked identical to a tamper.',
    date: 'July 2026',
    released: '2026-07-02',
    href: releaseTag('v2.21.0'),
  },
  {
    badge: 'security',
    badgeLabel: 'v2.20.0',
    icon: 'fa6-solid:shield-halved',
    title: 'v2.20.0: security and reliability hardening sweep',
    description:
      'A focused hardening pass from an adversarial audit of the certificate engine, deploy hooks, storage/backup, auth/RBAC and the audit trail; every change ships with regression tests. A configured API bearer token is now enforced on every gated endpoint (an API-only operator was previously left unauthenticated); off-site S3 backups refuse to run without an encryption passphrase; renewal certbot calls are bounded by a 30-minute timeout and a host-local cross-process lock stops duplicate ACME orders under multiple workers; renewed private keys keep mode 0600; an API key can no longer be minted with a higher role or broader domain scope than its creator; and signed audit checkpoints are now actually verified on GET /api/audit/verify, so a truncation, rewind or rewrite at or below a checkpoint fails verification.',
    date: 'July 2026',
    released: '2026-07-02',
    href: releaseTag('v2.20.0'),
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.19.0',
    icon: 'fa6-solid:gauge-high',
    title: 'v2.19.0: configurable API rate limits + rfc2136 CNAME delegation',
    description:
      'Per-endpoint API rate limits are now operator-tunable from Settings → API Keys (and GET/PUT /api/settings/rate-limits, admin) with an on/off toggle: a trusted automation fleet behind one egress IP no longer trips a hardcoded bucket, and changes apply live with no restart, sanitised on every request so a malformed entry can never disable a limit. DNS-alias (CNAME delegation) mode adds rfc2136: it writes the _acme-challenge TXT into the alias zone with a TSIG-signed dynamic update, discovering the owning zone from the server SOA, so one TSIG key can serve several zones including externally-managed domains. The v2.19.1 patch follows with a UI defect + accessibility sweep (WAI-ARIA dialogs and tabs, keyboard-operable rows, focus management) and design-token consistency.',
    date: 'June 2026',
    released: '2026-06-24',
    highlight: true,
    href: 'https://github.com/fabriziosalmi/certmate/releases/tag/v2.19.0',
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.18.0',
    icon: 'fa6-solid:tower-broadcast',
    title: 'v2.18.0: multi-protocol deployment probes + deploy-hook reliability',
    description:
      'The "is this certificate actually deployed?" probe grows beyond HTTPS-on-443: https-tls, plain tls, and smtp-starttls, with the port and protocol configurable per certificate from a new Probe tab. On a host that only reaches the internet through an HTTP proxy it tunnels the probe via CONNECT (HTTPS_PROXY/NO_PROXY) so the real peer certificate is still compared. The deploy-hook pipeline closes two gaps: scheduled auto-renewals now fire deploy hooks (a background renewal no longer updates the cert on disk while the live endpoint keeps serving the old one), and a failing hook surfaces its stderr from the Activity page instead of a bare exit code. v2.18.1 adds dashboard polish and translated docs (FR/IT/DE/ES).',
    date: 'June 2026',
    released: '2026-06-24',
    highlight: true,
    href: 'https://github.com/fabriziosalmi/certmate/releases/tag/v2.18.0',
  },
  {
    badge: 'security',
    badgeLabel: 'v2.17.0',
    icon: 'fa6-solid:file-signature',
    title: 'v2.17.0: third-party-verifiable audit trail',
    description:
      'Completes the agentic audit trail: the tamper-evident record can now be verified by a third party, off the box, without running or trusting CertMate. GET /api/audit/export returns an Ed25519-signed, self-verifying bundle (manifest, entries, signature) pinning the instance fingerprint, public key, seq range and head hash; GET /api/audit/public-key exposes the signing identity to pin out of band. A dependency-free verifier (python -m modules.core.audit_verify) checks the chain structure, manifest consistency, the Ed25519 signature and the key fingerprint. The v2.17.1 patch lands five must-fix hardenings: client-cert Common Name path traversal, a backup restore that downgraded private keys to world-readable, an unauthenticated /api/metrics, sessions that survived a user being disabled or demoted, and webhook secrets clobbered on a generic settings save.',
    date: 'June 2026',
    released: '2026-06-15',
    highlight: true,
    href: 'https://github.com/fabriziosalmi/certmate/releases/tag/v2.17.0',
  },
  {
    badge: 'security',
    badgeLabel: 'v2.16.0',
    icon: 'fa6-solid:fingerprint',
    title: 'v2.16.0: Agentic cert-lifecycle audit trail',
    description:
      'When an AI/MCP agent renews or replaces certificates on a schedule, "it ran" is not an audit trail. Every certificate action (create, renew, reissue, deploy, auto-renew, and unattended scheduled renewals) is now attributed to who or what acted (human, API token, or AI agent, down to the API key) and what triggered it. Entries are written into a tamper-evident SHA-256 hash chain; a standalone, dependency-free verifier (and a GET /api/audit/verify endpoint) detects any modification, deletion, or reorder. A new compliance note maps the trail honestly to NIS2, the EU AI Act Art. 50 transparency spirit, and ISO 42001. v2.16.1 also retires the discontinued BuyPass Go CA.',
    date: 'June 2026',
    released: '2026-06-15',
    highlight: true,
    href: 'https://github.com/fabriziosalmi/certmate/releases/tag/v2.16.0',
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.15.0',
    icon: 'fa6-solid:bell',
    title: 'v2.15.0: notifications, Grafana monitoring & MCP agent tooling',
    description:
      'Three first-class notification channels (Telegram, ntfy, Gotify) alongside Slack/Discord/webhook, with per-event filtering and a test button. An importable observability bundle: an 11-panel Grafana dashboard (inventory, days-to-expiry, status and provider breakdowns, cache, uptime) plus Prometheus alert rules, with /metrics populated. The built-in MCP server grows to 13 tools (per-domain detail, async job polling, certificate download, auto-renew toggle, DNS account listing, activity log) with an "operating CertMate with an AI agent" scheduling guide.',
    date: 'June 2026',
    released: '2026-06-15',
    highlight: true,
    href: 'https://github.com/fabriziosalmi/certmate/releases/tag/v2.15.0',
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.13.0',
    icon: 'fa6-solid:pen-to-square',
    title: 'v2.13.0: edit & reissue certificates in place',
    description:
      'Extend or drop a certificate\'s SAN entries, and change its DNS, alias, or CA configuration, without delete + recreate. POST /api/certificates/<domain>/reissue reissues over the existing certbot lineage; omitted fields keep the values the certificate was issued with, so expanding or shrinking a SAN set never requires re-entering DNS/alias/CA config. The old certificate keeps serving until certbot succeeds. Available in the dashboard via an Edit & Reissue action prefilled from the certificate\'s metadata.',
    date: 'June 2026',
    released: '2026-06-11',
    href: 'https://github.com/fabriziosalmi/certmate/releases/tag/v2.13.0',
  },
  {
    badge: 'fix',
    badgeLabel: 'v2.8.3',
    icon: 'fa6-solid:wrench',
    title: 'v2.8.3: Azure sub-delegated DNS alias fix',
    description:
      'Hotfix for Azure DNS-01 alias mode against a sub-delegated validation zone (e.g. acme-validation.example.com delegated under example.com): issuance failed because Lexicon resolves the hosted zone with tldextract, which collapses any name back to the registered domain. CertMate now sets resolve_zone_name so Lexicon resolves the real zone via a dnspython SOA lookup from the full alias FQDN. Upgrade recommended if you use Azure DNS alias mode with a delegated validation zone.',
    date: 'May 2026',
    released: '2026-05-23',
    highlight: true,
    href: 'https://github.com/fabriziosalmi/certmate/releases/tag/v2.8.3',
  },
  {
    badge: 'milestone',
    badgeLabel: 'v2.8.2',
    icon: 'fa6-solid:shield-halved',
    title: 'v2.8.2: Security Audit Hardening & UI/UX Audit Response',
    description:
      'A comprehensive security and UI audit response bringing logical hardening to the backend. Features audit logging for storage updates, migrations, Azure Key Vault backfills, and DNS provider changes. Hardens backups with path traversal validation, aligns backup pruning/timing to UTC. Incorporates 60+ UI/UX fixes including dark mode visibility improvements, ARIA accessibility, focus trapping/restores, and spinner loading safeguards.',
    date: 'May 2026',
    released: '2026-05-22',
    highlight: true,
    href: 'https://github.com/fabriziosalmi/certmate/releases/tag/v2.8.2',
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.8.1',
    icon: 'fa6-solid:robot',
    title: 'v2.8.1: Log Sanitizer, Zombie Certificate Scanner & MCP Server',
    description:
      'Features a Log Sanitizer to automatically redact API tokens, private keys, and PEM blocks. Adds a multi-threaded Zombie Certificate Scanner to identify and clean up orphan certificates. Introduces the CertMate MCP (Model Context Protocol) Server for integrating agentic AI assistants. Adds a Diagnostics Snapshot with a UI copy/clipboard helper.',
    date: 'May 2026',
    released: '2026-05-22',
    highlight: true,
    href: 'https://github.com/fabriziosalmi/certmate/releases/tag/v2.8.1',
  },
  {
    badge: 'milestone',
    badgeLabel: 'v2.8.0',
    icon: 'fa6-solid:file-shield',
    title: 'v2.8.0: certificate formats, SSO user management & faster listing',
    description:
      'Encrypted Windows .pfx (PKCS#12) export written on every issuance/renewal with a stable fingerprint for polling; PKCS#1/SEC1 private-key download for legacy stacks (?key_format=pkcs1); CERTMATE_CHAIN_PATH (intermediates only) exposed to deploy hooks. SSO user-management hardening: IdP-linked accounts are badged, can\'t take a local password, and the sole remaining admin can no longer be deleted or disabled. Certificate listing replaces the per-row openssl subprocess with in-process parsing plus a cached info read, and routine backups now skip certbot scratch while keeping renewal lineage.',
    date: 'May 2026',
    released: '2026-05-21',
    highlight: true,
    href: 'https://github.com/fabriziosalmi/certmate/releases/tag/v2.8.0',
  },
  {
    badge: 'milestone',
    badgeLabel: 'v2.7.0',
    icon: 'fa6-solid:id-badge',
    title: 'v2.7.0: OIDC / SSO authentication',
    description:
      'Authorization Code + PKCE via Authlib, IdP-claim-based role mapping (case-insensitive, first-match-wins), JIT or link-by-email provisioning with mandatory email_verified gate against account-takeover via self-service-signup IdPs. Dedicated audit-logged settings endpoint kept separate from the bulk settings POST so a scoped key cannot mutate OIDC config. Concurrency-safe JIT path routed through the settings RLock.',
    date: 'May 2026',
    released: '2026-05-21',
    highlight: true,
    href: 'https://github.com/fabriziosalmi/certmate/releases/tag/v2.7.0',
  },
  {
    badge: 'security',
    badgeLabel: 'Audit',
    icon: 'fa6-solid:shield-halved',
    title: 'Internal security audit: 11 findings closed in one day',
    description:
      'Four-angle audit on authz/scope coverage, secrets handling, path traversal completeness and shell injection. Closed: backup ZIP plaintext credentials (mask-by-default + admin opt-in for full DR, chmod 0600), settings-mutating routes that destroyed credentials on round-trip POST, path traversal at the WRITE boundary on /api/certificates/create, client-cert API role + private-key gating, certbot stderr leak on credential-file parse errors, acme-dns shared-secret masking, settings GET cross-tenant domain disclosure. ~115 regression tests added.',
    date: 'May 2026',
    highlight: true,
    href: 'https://github.com/fabriziosalmi/certmate/pulls?q=is%3Apr+is%3Amerged+label%3Aaudit',
  },
  {
    badge: 'feature',
    badgeLabel: 'v2.6.x',
    icon: 'fa6-solid:network-wired',
    title: 'v2.6.x: Azure Key Vault + nested-subdomain wildcards + storage hot-reload',
    description:
      'Native Azure Key Vault Certificate-object storage mode (AKS / App Service / Front Door consume it directly). Wildcard cert issuance for nested subdomains against the parent hosted zone, with per-provider zone discovery (Azure today, registry-keyed for future providers). Storage backend hot-reloads when certificate_storage changes: no restart required. Configurable cert key shape (RSA 2048/3072/4096 or ECDSA P-256/P-384).',
    date: 'May 2026',
    href: 'https://github.com/fabriziosalmi/certmate/releases',
  },
  {
    badge: 'fix',
    badgeLabel: 'v2.6.9',
    icon: 'fa6-solid:wrench',
    title: 'v2.6.9: Azure DNS sp_* keys + zoneN mapping',
    description:
      'certbot-dns-azure 2.x expects dns_azure_sp_client_id / dns_azure_sp_client_secret and parses subscription + resource group out of dns_azure_zoneN lines. The previous bare-key format was silently ignored by the plugin and aborted with "No authentication methods have been configured for Azure DNS" before any DNS challenge could run.',
    date: 'May 2026',
    released: '2026-05-18',
    href: 'https://github.com/fabriziosalmi/certmate/releases/tag/v2.6.9',
  },
  {
    badge: 'milestone',
    badgeLabel: 'v2.5.x',
    icon: 'fa6-solid:star',
    title: 'v2.5.x: UI rewrite + multi-audit response',
    description:
      'Full template sweep (51 fixes across all templates), standardized modal macro with Esc/backdrop/focus-trap, accessibility passes, deploy-hook parameter-expansion bypass closed, metadata RMW race fixed, corrupt-metadata quarantine, scheduler /health surfacing. +160 unit tests on previously-uncovered crypto-critical modules (Private CA, CSR handler, OCSP/CRL, storage backends).',
    date: 'May 2026',
    href: 'https://github.com/fabriziosalmi/certmate/releases',
  },
  {
    badge: 'feature',
    badgeLabel: 'Feature',
    icon: 'fa6-solid:certificate',
    title: 'Client Certificates Management',
    description:
      'Complete client certificate lifecycle with OCSP responder, CRL distribution, batch CSV import (up to 100 identities per call), audit logging, and per-file role gating: viewers pull cert/chain/csr, operators pull privkey, admins revoke.',
    date: 'January 2026',
  },
  {
    badge: 'security',
    badgeLabel: 'Security',
    icon: 'fa6-solid:key',
    title: 'Scoped API Keys + RBAC',
    description:
      'Three-tier role model (admin / operator / viewer) plus scoped API keys with allowed_domains enforcement. Bearer-token rotation, audit log for sensitive setting changes, per-IP rate limiting on auth endpoints.',
    date: 'December 2025',
  },
];
