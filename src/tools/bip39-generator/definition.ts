import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "bip39-generator",
  name: "BIP39 Mnemonic Generator",
  description:
    "Generate and validate BIP39 recovery mnemonics with entropy and seed, locally.",
  category: "security",
  keywords: [
    "bip39",
    "mnemonic",
    "seed",
    "phrase",
    "recovery",
    "wallet",
    "crypto",
    "entropy",
    "hd",
    "generator",
  ],
  tags: ["security", "generator"],
  execution: "local",
});
