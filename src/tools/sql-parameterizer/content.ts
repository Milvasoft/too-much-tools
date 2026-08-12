import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "SQL Parameterizer, Literals to Params",
  metaDescription:
    "Pull the string and number literals out of a SQL query into named parameters and a values list, formatted locally in your browser.",
  heading: "Pull literal values out of a query into parameters",
  intro:
    "When you copy a query straight out of application logs or a query history panel, the actual customer ID, status string or amount is baked into the text as a literal. This tool tokenizes the query, replaces each string or number literal with a placeholder in your chosen style, and lists the extracted values as JSON so you can reuse the query as a template. It runs locally, so the literal values, which are often real production data, never leave your browser.",
  steps: [
    "Paste a SQL query into the left panel, or start from the loaded example.",
    "Choose a placeholder style from the Style menu: @p1, :p1, $1, or plain ? positional markers.",
    "Read the parameterized query on the right, with each literal replaced by a placeholder.",
    "Copy the Parameters JSON below it to see the extracted values in placeholder order.",
  ],
  notes: [
    "The tokenizer distinguishes quoted string literals from bare numbers so digits inside an identifier or a quoted string are left alone; it also unescapes doubled single quotes ('') inside strings before listing the value.",
    "This is a formatting aid for pulling values out of a query, not a defence against SQL injection. Building parameterized queries safely in your application still requires your database driver's own prepared-statement or parameter-binding API.",
  ],
  faq: [
    {
      question: "Does this protect my application from SQL injection?",
      answer:
        "No, it only rewrites literal values into placeholders for readability and reuse. Real protection against injection comes from your database driver's prepared statements or parameter binding, not from text substitution in a browser tool.",
    },
    {
      question: "What placeholder styles are available?",
      answer:
        "Four styles: @p1 (SQL Server), :p1 (Oracle), $1 (Postgres), and ? for driver-agnostic positional placeholders, selectable from the Style dropdown above the input.",
    },
    {
      question: "Does it parameterize identifiers like table or column names?",
      answer:
        "No, only string and numeric literals are replaced. Table names, column names and keywords are left in the query exactly as written, since those cannot be bound as parameters in SQL anyway.",
    },
    {
      question: "What happens to the original quotes around string values?",
      answer:
        "Quotes are stripped from the extracted value in the parameters list, and any doubled single quotes inside the literal are collapsed back to one, matching standard SQL string escaping.",
    },
  ],
  related: ["sql-formatter", "sql-to-json", "connection-string", "json-string"],
});
