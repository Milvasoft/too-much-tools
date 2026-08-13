import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "IPv4 Range to CIDR Expander",
  metaDescription:
    "Enter a start and end IPv4 address and get the smallest CIDR block that contains both, with its netmask, prefix length and address count.",
  heading: "Turn a start-end address range into one CIDR block",
  intro:
    "Given a start and end IPv4 address, this tool finds the smallest single CIDR block that fully contains both, by locating the highest bit position where the two addresses differ and using it as the prefix length. It's useful when a firewall rule or access list is written as a range, like 192.168.1.5-192.168.1.20, and you need one CIDR block for a router ACL or cloud security group. The whole calculation is a few bitwise operations on two addresses, done locally.",
  steps: [
    "Enter the start address of the range in the first field.",
    "Enter the end address of the range in the second field.",
    "Read the resulting CIDR block, prefix length and netmask.",
    "Compare the block start and end addresses to your input range to see how far it was extended.",
  ],
  notes: [
    "The output block is always the smallest single CIDR that covers both addresses. If the range doesn't already sit on a power-of-two boundary, the block extends outward to the nearest network and broadcast address, so the result can be wider than the range you entered.",
  ],
  faq: [
    {
      question: "how do I find the CIDR for a range of IP addresses?",
      answer:
        "Enter the first and last address of the range. The tool XORs them to find the highest bit where they differ, uses that to set the prefix length, then reports the smallest CIDR block containing both addresses.",
    },
    {
      question: "why is the resulting block bigger than my original range?",
      answer:
        "A CIDR block must start on a network address and end on a broadcast address for its prefix length. If your range doesn't already align to that boundary, the smallest containing block extends past your original start or end.",
    },
    {
      question: "does it matter which address I enter first, start or end?",
      answer:
        "No, the tool sorts the two addresses before computing the block, so entering them in either order produces the same CIDR result.",
    },
    {
      question: "can I use this to check if two subnets can be summarized into one?",
      answer:
        "Yes, enter the first address of one subnet and the last address of the other. The resulting prefix is the summary route, though you should confirm it doesn't also cover addresses outside your intended subnets.",
    },
  ],
  related: ["ipv4-subnet-calculator", "ipv4-address-converter", "ipv6-ula-generator"],
});
