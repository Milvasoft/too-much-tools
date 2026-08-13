import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "TOTP Generator, QR Code & Validator",
  metaDescription:
    "Generate RFC 6238 time-based one-time codes from a Base32 secret, view a scannable otpauth QR code, and validate a code, computed locally.",
  heading: "Generate and validate RFC 6238 TOTP codes",
  intro:
    "This tool implements TOTP (RFC 6238) on top of HOTP (RFC 4226), computing HMAC-SHA1, SHA-256 or SHA-512 codes over 30-second (or custom-length) time steps from a Base32 secret. It shows the current code counting down live, renders an otpauth:// QR code you can scan with an authenticator app, and can validate whether a code you enter matches. The secret and any code you check are only ever handled in your browser.",
  steps: [
    "Enter an existing Base32 secret, or generate a random one.",
    "Set digits (commonly 6), period in seconds (commonly 30) and the HMAC algorithm.",
    "Scan the generated otpauth QR code with an authenticator app, or copy the secret.",
    "Watch the current code and its countdown update automatically as time passes.",
    "Paste a code into the validator to check it against the current and previous window.",
  ],
  notes: [
    "The QR code encodes a standard otpauth:// provisioning URI with the secret, issuer, digits, period and algorithm, the same format Google Authenticator, Authy and most password managers scan to set up an account.",
    "Validation checks the current time step and the one immediately before it, a common one-step grace window for clock drift, so a code generated just before it expired can still validate for a short time after.",
  ],
  faq: [
    {
      question: "Does this tool store or transmit my TOTP secret?",
      answer:
        "No, the secret you enter or generate, and every code derived from it, are computed with the Web Crypto API inside your browser tab and are never sent anywhere or persisted after you leave the page.",
    },
    {
      question: "Can I use this to set up 2FA on a real account?",
      answer:
        "Yes for the QR code and provisioning flow, since it follows the same otpauth:// format authenticator apps expect, but for ongoing use, scan it into a dedicated authenticator app or hardware key rather than relying on a browser tab as your 2FA device.",
    },
    {
      question: "What's the difference between HOTP and TOTP here?",
      answer:
        "HOTP (RFC 4226) computes a code from a counter value; TOTP (RFC 6238), what this tool primarily generates, derives that counter from the current time divided into fixed-length periods, so codes rotate automatically.",
    },
    {
      question: "Why did a code I typed fail validation?",
      answer:
        "The validator checks the current 30-second (or custom-length) window and the one before it; a code from further in the past, a mismatched digit count, or a wrong algorithm setting won't match.",
    },
  ],
  related: ["bcrypt-tool", "hash-generator", "jwt-decoder", "qr-generator"],
});
