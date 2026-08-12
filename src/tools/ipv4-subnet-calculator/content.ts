import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "IPv4 Subnet Calculator, CIDR",
  metaDescription:
    "Enter an IPv4 address and CIDR prefix to get the network, broadcast, netmask, wildcard mask, usable host range and host count, computed locally.",
  heading: "Network, broadcast and host range from a CIDR",
  intro:
    "This tool parses an address written as CIDR (192.168.1.10/24) or as an address and netmask, and computes the netmask, wildcard mask, network and broadcast addresses, first and last usable host, total and usable host counts, the legacy IP class, and whether the address falls inside an RFC 1918 private range. It's the calculation you reach for when sizing a subnet before cutting it, or checking what block an address you were handed belongs to. The masking happens on one 32-bit integer, entirely in your browser.",
  steps: [
    "Enter an address with a CIDR prefix, like 192.168.1.10/24, or as `address netmask`.",
    "Read the network and broadcast addresses computed from your prefix.",
    "Check the first and last usable host and the usable host count.",
    "Look at the IP class and private-range flag to see how the address is categorized.",
  ],
  notes: [
    "For a /31, the RFC 3021 point-to-point convention applies: there's no network/broadcast split, so both addresses count as usable. A /32 is a single host and is reported the same way, with total and usable hosts both equal to one.",
    "The private-range check covers exactly the three RFC 1918 blocks: 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. Addresses outside those, including CGNAT or link-local ranges, are reported as not private.",
  ],
  faq: [
    {
      question: "how many usable hosts are in a /24?",
      answer:
        "A /24 has 256 total addresses. Subtracting the network and broadcast addresses leaves 254 usable hosts, which the tool reports directly in the Usable hosts row.",
    },
    {
      question: "what's the difference between a /31 and a /32 subnet?",
      answer:
        "A /32 is a single host address with no network or broadcast. A /31, used for point-to-point links per RFC 3021, has two addresses and treats both as usable, since there's no room for a broadcast address.",
    },
    {
      question: "how do I know if an IP address is private?",
      answer:
        "Enter the address; the Private (RFC 1918) row checks it against the three private blocks, 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16, and reports yes or no.",
    },
    {
      question: "what is a wildcard mask and how is it different from a netmask?",
      answer:
        "A wildcard mask is the bitwise inverse of the netmask, used in Cisco access lists and OSPF configuration instead of a subnet mask. The tool computes it directly from your prefix and shows it alongside the netmask.",
    },
  ],
  related: [
    "ipv4-range-expander",
    "ipv4-address-converter",
    "ipv6-ula-generator",
    "random-port",
  ],
});
