import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "Git Cheatsheet, Searchable Commands",
  metaDescription:
    "Search a grouped list of common git commands, from setup and staging to rebase, stash and reflog, with a one-click copy for each command, in your browser.",
  heading: "The git commands you look up every few weeks",
  intro:
    "Most git commands are used rarely enough that the flags don't stick: was it `git restore` or `git checkout` to discard a change, is it `--soft` or `--mixed` for that reset? This memo groups the common ones under Setup & config, Staging & committing, Branches, Remotes & syncing, and History & undo, each with a one-line plain-English description, and a search box filters every group at once by command text or description.",
  steps: [
    'Type a keyword into the search box, such as "stash", "undo" or "rebase".',
    "Scan the matching groups; each command keeps its section heading for context.",
    "Read the one-line description next to each command to confirm it's the one you want.",
    "Hover a command and click the copy icon to grab it exactly as shown.",
    "Clear the search box to see the full list again, grouped from setup through history and undo.",
  ],
  notes: [
    'The search matches against both the command text and its description, so searching "discard" surfaces `git restore <path>` even though the word "discard" only appears in its description, not the command itself.',
    "This is a fixed, curated list of common commands, not a full manual; it favors the everyday staging, branching and undo workflow over every flag git supports, so obscure porcelain and plumbing commands are not included.",
  ],
  faq: [
    {
      question: "What's the difference between git restore and git reset?",
      answer:
        "This memo lists `git restore <path>` to discard working-tree changes and `git restore --staged <path>` to unstage a file, while `git reset --soft` or `--hard` rewinds commits themselves, which is a different operation covered separately under History & undo.",
    },
    {
      question: "How do I undo my last commit without losing the changes?",
      answer:
        "Use `git reset --soft HEAD~1`, listed under History & undo, which removes the last commit but keeps its changes staged, ready to be re-committed differently or added to.",
    },
    {
      question: "How do I recover a commit I think I lost?",
      answer:
        'Search "reflog" to find `git reflog`, which lists every place HEAD has pointed, including commits no longer reachable from any branch, letting you find and check out or cherry-pick a commit you thought was gone.',
    },
    {
      question: "Does this cheatsheet cover git stash?",
      answer:
        'Yes, under History & undo you\'ll find `git stash` to shelve uncommitted changes and `git stash pop` to restore them, both searchable by typing "stash" into the filter box.',
    },
  ],
  related: ["chmod-calculator", "regex-tester", "sql-formatter", "docker-run-to-compose"],
});
