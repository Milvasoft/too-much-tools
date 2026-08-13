import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "Data Size Converter, Bytes to KB, KiB",
  metaDescription:
    "Convert one value across bits, decimal KB/MB/GB/TB/PB and binary KiB/MiB/GiB/TiB/PiB at once, with a best-fit readout in both notations, run locally.",
  heading: "Convert bytes to KB, KiB, Mbit and back in one pass",
  intro:
    "Storage and bandwidth are advertised in decimal units, where 1 KB is 1000 bytes, but operating systems and RAM report binary units, where 1 KiB is 1024 bytes, and the gap between the two grows at every step up. Enter a value and a source unit and this tool converts it into bits, every decimal size up to petabytes and every binary size up to pebibytes at the same time, so you can see exactly how a number changes depending on which convention produced it.",
  steps: [
    "Enter a numeric value in the Value field.",
    "Pick the unit that value is currently in from the From unit dropdown.",
    'Read the "Best fit" line for the value expressed in its most natural binary and decimal unit.',
    "Scan the Bits, Decimal and Binary columns for the same value in every other unit.",
    "Hover a row and click the copy icon to grab that converted number.",
  ],
  notes: [
    "Decimal units (KB, MB, GB, TB, PB) use base 1000, matching how drive manufacturers and network speeds are marketed; binary units (KiB, MiB, GiB, TiB, PiB) use base 1024, matching how most operating systems report file and memory sizes.",
    "Bit units (bit, Kbit, Mbit, Gbit) are decimal-based and divided by 8 relative to their byte equivalents, which is the convention used for network throughput, so 8 Mbit equals 1 MB, not 1 MiB.",
  ],
  faq: [
    {
      question: "What's the difference between KB and KiB?",
      answer:
        "KB is 1000 bytes under the decimal (SI) convention this tool uses, while KiB is 1024 bytes under the binary (IEC) convention; the same file size shows a slightly smaller number in KB than in KiB.",
    },
    {
      question: "Why does my file manager show a different size than the download page?",
      answer:
        "The download page likely advertises size in decimal units (1 MB = 1,000,000 bytes) while your operating system's file manager reports the same bytes in binary units (1 MiB = 1,048,576 bytes), which this tool converts between directly.",
    },
    {
      question: "How do I convert megabits to megabytes?",
      answer:
        "Set the From unit to Mbit and enter your value; the Decimal column's MB row shows the byte equivalent, since network speeds are conventionally measured in bits while file sizes are measured in bytes, an 8x difference.",
    },
    {
      question: "Does this tool round the converted values?",
      answer:
        "Displayed numbers are formatted to a readable number of decimal places and trimmed of trailing zeros, switching to exponential notation only for extremely large or small results, but the underlying conversion itself is exact floating-point math.",
    },
  ],
  related: [
    "number-base",
    "percentage-calculator",
    "temperature-converter",
    "chmod-calculator",
  ],
});
