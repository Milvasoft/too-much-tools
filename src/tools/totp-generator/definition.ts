import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "totp-generator",
  name: "TOTP Generator & Validator",
  description:
    "Generate time-based one-time codes (RFC 6238) from a secret, with a QR code and validator, locally.",
  category: "security",
  keywords: [
    "totp",
    "otp",
    "2fa",
    "mfa",
    "authenticator",
    "one-time",
    "code",
    "hotp",
    "rfc6238",
    "google authenticator",
  ],
  tags: ["security", "generator"],
  execution: "local",
});
