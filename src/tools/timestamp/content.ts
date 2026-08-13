import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "Unix Timestamp & Time Zone Converter",
  metaDescription:
    "Convert a Unix timestamp or date string to ISO 8601, UTC and ten world time zones at once, with automatic seconds-versus-milliseconds detection, all local.",
  heading: "Convert one timestamp into every format and time zone you need",
  intro:
    "A Unix timestamp or an ISO string from an API response is only useful once you know what it means in your own time zone, and pasting the same value into ten different converters gets old fast. This tool accepts a Unix timestamp, in either seconds or milliseconds, or any date string JavaScript's Date can parse, and shows it as ISO 8601, UTC, your local time, a relative phrase like '3 hours ago', and the equivalent time in ten common IANA time zones at once. Parsing and formatting both run locally.",
  steps: [
    "Type a Unix timestamp or a date string into the input field, or click Now to fill in the current time.",
    "Check whether the value was read as seconds or milliseconds; 13 or more digits are treated as milliseconds.",
    "Read the ISO 8601, UTC, Local and Relative rows for the parsed moment.",
    "Scroll the Time zones list to see the same moment formatted for cities including New York, London, Istanbul, Kolkata, Shanghai and Tokyo.",
    "Hover any row and use its copy button to grab just that value.",
  ],
  notes: [
    "Digit count decides the unit: a numeric input of 13 or more digits is read as milliseconds since the epoch, anything shorter is read as seconds, which matches how most languages emit Date.now() versus time().",
    "Non-numeric input is parsed with JavaScript's Date constructor, so ISO 8601 strings and most RFC-style date strings work, but ambiguous formats such as MM/DD versus DD/MM can be read differently than you intend.",
  ],
  faq: [
    {
      question: "How does this tool know if my timestamp is seconds or milliseconds?",
      answer:
        "It counts the digits: a value of 13 digits or more is treated as milliseconds since the Unix epoch, anything with fewer digits is treated as seconds, which matches typical output from most programming languages.",
    },
    {
      question: "What is a Unix timestamp?",
      answer:
        "It is the number of seconds, or milliseconds, that have elapsed since 00:00:00 UTC on January 1, 1970, used widely in APIs, logs and databases because it is a single unambiguous number regardless of time zone.",
    },
    {
      question: "Can I paste an ISO 8601 date instead of a number?",
      answer:
        "Yes, any string JavaScript's Date constructor can parse works, including ISO 8601 timestamps with a time zone offset, and the tool converts it the same way as a numeric Unix timestamp.",
    },
    {
      question: "Does the Relative time value update automatically?",
      answer:
        "Yes, the current time it compares against ticks every second, so a Relative value like 'in 2 minutes' or '5 seconds ago' keeps counting without needing to re-enter the timestamp.",
    },
  ],
  related: ["cron-viewer", "datetime-playground", "eta-calculator", "chronometer"],
});
