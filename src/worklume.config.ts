// Worklume facts, in one place.
// A value with [square brackets] is a placeholder waiting for the owner. It shows in the local
// draft (npm run dev) and is dropped from the published build. Replace it with the confirmed
// value, without brackets, to publish it.
const facts = {
  // Rupees, excluding GST. yearly = price for the year; monthly = price per month when billed monthly.
  plans: [
    { name: "Small office", staff: "Up to 10 staff", yearly: 24000, monthly: 2499 },
    { name: "Practice", staff: "11–25 staff", yearly: 48000, monthly: 4999 },
    { name: "Firm", staff: "26–50 staff", yearly: 84000, monthly: 8999 },
  ],
  // Own office server: yearly licence only.
  onPrem: [
    { staff: "Up to 10 staff", yearly: 36000 },
    { staff: "11–25 staff", yearly: 72000 },
    { staff: "26–50 staff", yearly: 126000 },
  ],
  onPremInstall: 14999,
  // Device certificates (mTLS) are on in production: confirmed by the owner. Set to false if that changes.
  deviceCertificates: true,

  foundingFirms: "[10]" as string | null,
  pilotPlaces: "[10] pilot places for the [2027] season." as string | null,
  replyWithin: "[2 working days]" as string | null,
  windows: "Windows office PCs. [Owner: minimum Windows version]" as string | null,
  setupTime: "[Owner: real figure after the first pilot]" as string | null,
  importTime: "[in minutes]" as string | null, // client list import, e.g. "in 10 minutes"; real figure after the first pilot
  serverSpec: "[Owner: minimum server spec, after the first on-prem install]" as string | null,
  privacyEmail: "[privacy contact email]" as string | null,
  // Documents: put the PDF in public/worklume/ and give its path, e.g. "/worklume/employee-policy.pdf"
  policyPdf: "[owner to supply PDF]" as string | null,
  dpaPdf: "[owner to supply PDF after the lawyer review]" as string | null,
  terms: "[owner to supply]" as string | null,
};

export const isPlaceholder = (v: unknown) => typeof v === "string" && v.includes("[");

export const worklume = (import.meta.env.DEV
  ? facts
  : Object.fromEntries(Object.entries(facts).map(([k, v]) => [k, isPlaceholder(v) ? null : v]))) as typeof facts;
