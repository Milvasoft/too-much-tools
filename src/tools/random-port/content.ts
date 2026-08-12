import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "Random Port Number Generator",
  metaDescription:
    "Generate one or more random TCP/UDP port numbers within a range you set, useful for picking a free-looking local dev server or service port.",
  heading: "Pick random port numbers within a range you set",
  intro:
    "This tool generates one or more random integers between a Min and Max you set, defaulting to 1024-65535, the non-privileged and ephemeral range, and deduplicates them so a batch never repeats a number, capped at however many ports actually exist in the range. It's useful for picking a port for a local dev server, a docker-compose mapping, or a config file, when you want a number unlikely to collide with a commonly used default. It does not check whether the port is actually free on your machine or network; it only generates a number.",
  steps: [
    "Set Min and Max to the port range you want to draw from.",
    "Set Count for how many distinct ports to generate at once.",
    "Click Generate for a fresh batch, or reload the page for the default range.",
    "Copy a single port, or use Copy all to grab the whole list.",
  ],
  notes: [
    "The default range, 1024-65535, avoids the well-known ports below 1024 that are reserved for standard services. Numbers within a batch are always unique, but the tool has no way to check whether a given port is actually free on your machine or network.",
  ],
  faq: [
    {
      question: "what port range should I use for a local dev server?",
      answer:
        "Ports 1024-65535 avoid the privileged range reserved for standard services like HTTP or SSH. This is the tool's default, and it's a common convention for local development servers and ad hoc services.",
    },
    {
      question: "does this check if the port is actually free on my machine?",
      answer:
        "No, it only generates a number within the range you set. It doesn't query your operating system or network, so confirm the port isn't already bound before using it.",
    },
    {
      question: "can I generate multiple random ports without duplicates?",
      answer:
        "Yes, set Count to the number you need. The generator keeps drawing until it has that many distinct values, capped at however many ports actually exist in your chosen range.",
    },
    {
      question:
        "what's the difference between well-known, registered and ephemeral ports?",
      answer:
        "Well-known ports, 0-1023, are reserved for standard services; registered ports, 1024-49151, are used by named applications; ephemeral ports, 49152-65535, are assigned temporarily by the OS. The tool's default range spans the latter two.",
    },
  ],
  related: ["ipv4-subnet-calculator", "mac-address-generator", "ipv6-ula-generator"],
});
