import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "Email Normalizer for Dedup & Gmail Dots",
  metaDescription:
    "Reduce an email address to its canonical form by stripping +tags and, for Gmail, dots, so you can spot duplicate signups locally in the browser.",
  heading: "Collapse Gmail dots and +tags to a canonical address",
  intro:
    "This tool normalizes an email address the way Gmail itself treats it: it lowercases the address, drops anything after a `+` in the local part for every provider, and for gmail.com and googlemail.com addresses also strips dots and rewrites googlemail.com to gmail.com. It's useful for spotting duplicate accounts in a signup list or a support queue where the same person used jane.doe@gmail.com and janedoe+newsletter@gmail.com. Since email lists are personal data, normalization runs on your input in the browser and nothing is uploaded.",
  steps: [
    "Paste an email address into the input field.",
    "Read the normalized result and whether it differs from what you entered.",
    "Copy the canonical address to compare against other entries.",
    "Repeat for each address you're checking for duplicates.",
  ],
  notes: [
    "Only gmail.com and googlemail.com get dot-stripping, matching how Gmail actually routes mail; other providers like Outlook or Yahoo keep dots as significant characters in the local part, since they don't ignore them the way Gmail does.",
    "The `+tag` subaddressing convention is dropped for every domain, not just Gmail, since most major providers (Gmail, Outlook, Fastmail, and others) support plus-addressing and route the tagged mail to the base inbox.",
  ],
  faq: [
    {
      question: "Why does it only strip dots from Gmail addresses?",
      answer:
        "Gmail is unusual in ignoring dots in the local part of the address entirely, so john.doe@gmail.com and johndoe@gmail.com reach the same inbox. Most other providers treat dots as significant, so stripping them there would be incorrect.",
    },
    {
      question: "Does this verify the email address actually exists?",
      answer:
        "No, it only reformats the address into a canonical string for comparison; it doesn't check DNS records, send mail, or confirm the mailbox is real.",
    },
    {
      question: "Is my email list uploaded when I normalize addresses?",
      answer:
        "No, normalization is plain string processing that runs in your browser tab, so the addresses you paste in are never sent to a server.",
    },
    {
      question: "What happens to the +tag part of an address?",
      answer:
        "Everything from the `+` onward in the local part is removed before the domain check, so support+billing@example.com and support@example.com both normalize to support@example.com.",
    },
    {
      question: "Does googlemail.com normalize the same as gmail.com?",
      answer:
        "Yes, googlemail.com is Google's alternate domain for the same Gmail accounts, so the tool rewrites it to gmail.com and applies the same dot-stripping before comparing.",
    },
  ],
  related: ["phone-parser", "csv-viewer", "list-converter", "regex-tester"],
});
