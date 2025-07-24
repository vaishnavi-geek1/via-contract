export function getBaseDomainFromHost(host: string): string | undefined {
  const parts = host.split(".");
  const tld = parts.at(-1)?.split(":")[0]; // remove port if present

  if (!tld) return;

  if (tld === "com") return `.${parts.at(-2)}.${tld}`; // e.g., .via-trm-staging.com
  if (tld === "nz") return `.${parts.at(-3)}.${parts.at(-2)}.${tld}`; // e.g., .via-trm-staging.ac.nz

  // Fallback for unknown TLDs (e.g., .org, .edu, .in, etc.)
  if (parts.length >= 2) {
    return `.${parts.slice(-2).join(".")}`;
  }

  return;
}
