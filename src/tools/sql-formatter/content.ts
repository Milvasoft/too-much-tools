import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "SQL Formatter for 8 Dialects",
  metaDescription:
    "Beautify SQL for Postgres, MySQL, MariaDB, SQLite, T-SQL, PL/SQL and BigQuery with configurable keyword casing, formatted entirely in your browser.",
  heading: "Turn a one-line query into readable SQL",
  intro:
    "A query copied from a log line, an ORM's debug output or a colleague's chat message usually arrives as one dense line with no indentation. This tool re-indents it, breaks clauses onto their own lines and applies consistent keyword casing for eight SQL dialects. Formatting runs locally in your browser, which matters when the query embeds real customer IDs, emails or other values you would rather not paste into a server.",
  steps: [
    "Paste the SQL into the left panel, or start from the loaded example query.",
    "Choose a dialect from the Dialect menu: Standard SQL, PostgreSQL, MySQL, MariaDB, SQLite, T-SQL or PL/SQL.",
    "Pick a keyword case: UPPERCASE, lowercase, or Preserve to leave your original casing untouched.",
    "Copy the formatted result from the right panel, or send it to another SQL tool.",
  ],
  notes: [
    "Dialect matters because clause syntax differs: T-SQL uses TOP and square-bracketed identifiers, PL/SQL has its own block structure, and BigQuery's standard SQL differs from PostgreSQL in subtle ways, so picking the wrong one can misplace line breaks around dialect-specific syntax.",
  ],
  faq: [
    {
      question: "Which SQL dialects does this formatter support?",
      answer:
        "Standard SQL, PostgreSQL, MySQL, MariaDB, SQLite, T-SQL (SQL Server) and PL/SQL (Oracle), plus BigQuery, each with its own keyword and clause handling from the sql-formatter library.",
    },
    {
      question: "Does formatting change what the query does?",
      answer:
        "No, formatting only changes whitespace, line breaks and keyword casing. The clauses, identifiers and literal values in the query are left exactly as written.",
    },
    {
      question: "Is my SQL sent to a server to be formatted?",
      answer:
        "No, the formatter runs in your browser, and for larger queries the work happens in a background worker so the page stays responsive without ever sending the SQL anywhere.",
    },
    {
      question: "Can I choose lowercase keywords instead of uppercase?",
      answer:
        "Yes, the Keywords menu offers UPPERCASE, lowercase, or Preserve, which keeps SELECT, FROM and other keywords exactly as you typed them.",
    },
  ],
  related: ["sql-parameterizer", "sql-to-json", "code-formatter", "json-viewer"],
});
