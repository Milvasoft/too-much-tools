/**
 * A searchable git command cheatsheet. Pure and local.
 */

export interface GitCommand {
  command: string;
  description: string;
}

export interface GitGroup {
  name: string;
  commands: GitCommand[];
}

export const GIT_MEMO: GitGroup[] = [
  {
    name: "Setup & config",
    commands: [
      { command: "git config --global user.name \"Name\"", description: "Set your name." },
      { command: "git config --global user.email \"you@example.com\"", description: "Set your email." },
      { command: "git init", description: "Create a new repository." },
      { command: "git clone <url>", description: "Clone a remote repository." },
    ],
  },
  {
    name: "Staging & committing",
    commands: [
      { command: "git status", description: "Show working-tree status." },
      { command: "git add <path>", description: "Stage changes." },
      { command: "git add -p", description: "Stage changes hunk by hunk." },
      { command: "git commit -m \"message\"", description: "Commit staged changes." },
      { command: "git commit --amend", description: "Rewrite the last commit." },
      { command: "git restore <path>", description: "Discard working changes." },
      { command: "git restore --staged <path>", description: "Unstage a file." },
    ],
  },
  {
    name: "Branches",
    commands: [
      { command: "git branch", description: "List branches." },
      { command: "git switch -c <name>", description: "Create and switch to a branch." },
      { command: "git switch <name>", description: "Switch branches." },
      { command: "git merge <name>", description: "Merge a branch into the current one." },
      { command: "git branch -d <name>", description: "Delete a merged branch." },
      { command: "git rebase <base>", description: "Reapply commits onto another base." },
    ],
  },
  {
    name: "Remotes & syncing",
    commands: [
      { command: "git remote -v", description: "List remotes." },
      { command: "git fetch", description: "Download objects without merging." },
      { command: "git pull", description: "Fetch and merge from the remote." },
      { command: "git push", description: "Upload commits to the remote." },
      { command: "git push -u origin <branch>", description: "Push and set upstream." },
    ],
  },
  {
    name: "History & undo",
    commands: [
      { command: "git log --oneline --graph", description: "Compact, visual history." },
      { command: "git diff", description: "Show unstaged changes." },
      { command: "git diff --staged", description: "Show staged changes." },
      { command: "git reset --soft HEAD~1", description: "Undo the last commit, keep changes staged." },
      { command: "git reset --hard <ref>", description: "Reset everything to a ref (destructive)." },
      { command: "git revert <ref>", description: "Create a commit that undoes another." },
      { command: "git stash", description: "Shelve changes for later." },
      { command: "git stash pop", description: "Restore shelved changes." },
      { command: "git cherry-pick <ref>", description: "Apply a specific commit." },
      { command: "git reflog", description: "See where HEAD has been (recover lost commits)." },
    ],
  },
];

/** Filter the cheatsheet by a free-text query over command and description. */
export function filterGitMemo(query: string): GitGroup[] {
  const q = query.trim().toLowerCase();
  if (!q) return GIT_MEMO;
  return GIT_MEMO.map((group) => ({
    name: group.name,
    commands: group.commands.filter(
      (c) =>
        c.command.toLowerCase().includes(q) || c.description.toLowerCase().includes(q),
    ),
  })).filter((group) => group.commands.length > 0);
}
