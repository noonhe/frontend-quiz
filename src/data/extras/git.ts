import type { Question } from '../../lib/types';

/** Scenario-based Git interview questions (≥50). */
export const gitQuestions: Question[] = [
  {
    id: 'git-undo-untracked',
    track: 'git',
    difficulty: 'senior',
    topics: ['basics', 'cleanup'],
    scenario:
      'You created several new files by mistake and have not staged them. You want them gone from the working tree (they are disposable). Safe approach?',
    choices: [
      '`git clean -fd` (after reviewing with `git clean -fdn`) for untracked files/dirs',
      '`git reset --hard` alone removes untracked files',
      '`git revert` deletes untracked files',
      '`git stash -u` permanently deletes them',
    ],
    correctIndex: 0,
    explanation:
      '`clean` removes untracked files; always dry-run first. `reset --hard` only affects tracked files.',
  },
  {
    id: 'git-undo-staged',
    track: 'git',
    difficulty: 'junior',
    topics: ['staging', 'undo'],
    scenario:
      'You ran `git add .` too early. You want to unstage everything but keep the edits in the files.',
    choices: [
      '`git restore --staged .` (or `git reset` / `git reset HEAD` on older Git)',
      '`git reset --hard` — keeps edits',
      '`git checkout -- .` unstages without touching the index',
      '`git commit --amend` unstages',
    ],
    correctIndex: 0,
    explanation:
      'Unstaging restores the index; working tree changes remain unless you also restore the files.',
  },
  {
    id: 'git-undo-commit-local',
    track: 'git',
    difficulty: 'senior',
    topics: ['commits', 'undo'],
    scenario:
      'You just committed locally (not pushed) and want to redo the last commit message and included files.',
    choices: [
      '`git commit --amend` (only if not pushed / you accept rewrite rules)',
      '`git revert HEAD` rewrites the same commit',
      '`git push --force` amends the message',
      '`git rebase -i` is required for a single tip commit always',
    ],
    correctIndex: 0,
    explanation:
      'Amend rewrites the tip commit. Avoid amending commits already shared unless the team allows force-push.',
  },
  {
    id: 'git-revert-vs-reset',
    track: 'git',
    difficulty: 'mid',
    topics: ['undo', 'collaboration'],
    scenario:
      'A bad commit is already on `main` and others have pulled. You need to undo its effect safely.',
    choices: [
      '`git revert <commit>` — adds a new commit that undoes the change',
      '`git reset --hard` on shared `main` and force-push without coordination',
      '`git clean` undoes commits',
      '`git stash` removes published history',
    ],
    correctIndex: 0,
    explanation:
      'Revert is the collaborative-safe undo on shared branches; reset rewrites history.',
  },
  {
    id: 'git-detached-head',
    track: 'git',
    difficulty: 'senior',
    topics: ['branches', 'head'],
    scenario:
      'You checked out a commit SHA to inspect code and made a fix. Git warns about detached HEAD. How do you keep the work?',
    choices: [
      'Create a branch from here (`git switch -c fix/...`) before leaving the detached state',
      'Detached commits are never recoverable even with a new branch',
      '`git push` from detached HEAD always updates main',
      'Only `git stash` can save detached work',
    ],
    correctIndex: 0,
    explanation:
      'Branch tip references preserve commits; detached HEADs are easy to “lose” when you checkout elsewhere.',
  },
  {
    id: 'git-merge-ff',
    track: 'git',
    difficulty: 'mid',
    topics: ['merge'],
    scenario:
      '`main` has not moved since you branched. Merging your feature into `main` produces a fast-forward. What does that mean?',
    choices: [
      '`main` tip simply moves forward to your branch tip — no merge commit needed',
      'Git creates a merge commit always',
      'Fast-forward discards your commits',
      'Fast-forward only happens with rebase',
    ],
    correctIndex: 0,
    explanation:
      'If the target has no unique commits, Git can fast-forward the pointer.',
  },
  {
    id: 'git-merge-conflict',
    track: 'git',
    difficulty: 'mid',
    topics: ['merge', 'conflicts'],
    scenario:
      'During merge, conflicts appear. After editing files, what completes the merge?',
    choices: [
      '`git add` the resolved files, then `git commit` (unless using a mergetool flow that commits)',
      '`git push` resolves conflicts',
      '`git stash` finishes the merge',
      '`git clean -fd` marks conflicts resolved',
    ],
    correctIndex: 0,
    explanation:
      'Resolving is staging the fixed files and completing the merge commit.',
  },
  {
    id: 'git-rebase-onto',
    track: 'git',
    difficulty: 'mid',
    topics: ['rebase'],
    scenario:
      'Your feature branch is behind `main`. You want a linear history before opening a PR. Common approach?',
    choices: [
      '`git fetch` then `git rebase origin/main` on the feature branch',
      '`git merge` is the only way to update a feature branch',
      '`git reset --hard origin/main` keeps your commits',
      '`git rebase` rewrites `main` by default',
    ],
    correctIndex: 0,
    explanation:
      'Rebasing replays your commits on top of updated `main` for a cleaner PR diff.',
  },
  {
    id: 'git-rebase-shared',
    track: 'git',
    difficulty: 'senior',
    topics: ['rebase', 'collaboration'],
    scenario:
      'Why do many teams forbid rebasing commits already pushed to a shared branch others build on?',
    choices: [
      'Rebase rewrites SHAs; teammates’ history diverges and force-pushes become painful/dangerous',
      'Rebase deletes remote remotes',
      'Rebase cannot run on pushed commits technically',
      'GitHub rejects all rebased PRs',
    ],
    correctIndex: 0,
    explanation:
      'History rewriting on shared tips causes duplicate commits and recovery pain.',
  },
  {
    id: 'git-interactive-rebase',
    track: 'git',
    difficulty: 'junior',
    topics: ['rebase', 'commits'],
    scenario:
      'You want to squash the last 3 local commits into one before push. Command family?',
    choices: [
      '`git rebase -i HEAD~3` then mark commits `squash`/`fix`',
      '`git merge --squash HEAD~3` on the same branch tip always',
      '`git cherry-pick -3`',
      '`git stash pop` three times',
    ],
    correctIndex: 0,
    explanation:
      'Interactive rebase is the standard tool for reordering/squashing local commits.',
  },
  {
    id: 'git-cherry-pick',
    track: 'git',
    difficulty: 'mid',
    topics: ['cherry-pick'],
    scenario:
      'A hotfix commit exists on a release branch and must be applied onto `main` without merging the whole branch.',
    choices: [
      '`git cherry-pick <sha>` onto `main`',
      '`git rebase release` onto main always brings only one commit',
      '`git pull release` cherry-picks automatically',
      '`git stash apply <sha>`',
    ],
    correctIndex: 0,
    explanation:
      'Cherry-pick copies a commit’s changes as a new commit on the current branch.',
  },
  {
    id: 'git-stash-wip',
    track: 'git',
    difficulty: 'mid',
    topics: ['stash'],
    scenario:
      'You must switch branches quickly but have dirty tracked and untracked files you need later.',
    choices: [
      '`git stash push -u -m "wip"` (include untracked), then switch, later `stash pop`/`apply`',
      '`git commit` is required; stash cannot hold untracked files',
      '`git clean` saves WIP',
      '`git archive` is the stash equivalent',
    ],
    correctIndex: 0,
    explanation:
      'Stash can include untracked with `-u`; remember pop can conflict.',
  },
  {
    id: 'git-reflog',
    track: 'git',
    difficulty: 'mid',
    topics: ['recovery', 'reflog'],
    scenario:
      'You “lost” a commit after a bad reset. It was recent on your machine. First recovery tool?',
    choices: [
      '`git reflog` to find the old HEAD SHA, then branch/reset to it',
      '`git clean` restores commits',
      'Only GitHub support can recover local commits',
      '`git gc` prints lost commits',
    ],
    correctIndex: 0,
    explanation:
      'Reflog records where HEAD pointed locally — lifesaver for “lost” commits.',
  },
  {
    id: 'git-bisect',
    track: 'git',
    difficulty: 'senior',
    topics: ['debugging', 'bisect'],
    scenario:
      'A bug appeared sometime in the last 200 commits. Efficient way to find the introducing commit?',
    choices: [
      '`git bisect` with good/bad markers (optionally scripted)',
      'Manually checkout every commit linearly without binary search',
      '`git blame` always finds regressions across commits',
      '`git stash` binary searches history',
    ],
    correctIndex: 0,
    explanation:
      'Bisect binary-searches history to locate the first bad commit.',
  },
  {
    id: 'git-blame',
    track: 'git',
    difficulty: 'senior',
    topics: ['debugging', 'blame'],
    scenario:
      'You need to know who last changed a suspicious line and in which commit.',
    choices: [
      '`git blame <file>` (GUI annotate views equivalent)',
      '`git bisect` per line',
      '`git shortlog` per line',
      '`git ls-files -s`',
    ],
    correctIndex: 0,
    explanation:
      'Blame annotates each line with commit/author metadata.',
  },
  {
    id: 'git-remote-tracking',
    track: 'git',
    difficulty: 'junior',
    topics: ['remotes', 'branches'],
    scenario:
      'What does `origin/main` represent compared to local `main`?',
    choices: [
      'A remote-tracking branch — your last known tip of `main` on `origin` after fetch',
      'An identical always-live pointer that updates on the server without fetch',
      'A tag',
      'Your local staging area',
    ],
    correctIndex: 0,
    explanation:
      'Remote-tracking branches update on fetch/pull; they are local snapshots of remotes.',
  },
  {
    id: 'git-fetch-vs-pull',
    track: 'git',
    difficulty: 'senior',
    topics: ['remotes'],
    scenario:
      'You want to see new remote commits without merging them into your current branch yet.',
    choices: [
      '`git fetch` (then inspect/diff/merge/rebase deliberately)',
      '`git pull` never merges',
      '`git remote -v` downloads objects',
      '`git status` fetches',
    ],
    correctIndex: 0,
    explanation:
      'Fetch updates remote-tracking refs; pull = fetch + merge/rebase into the current branch.',
  },
  {
    id: 'git-upstream',
    track: 'git',
    difficulty: 'senior',
    topics: ['remotes', 'branches'],
    scenario:
      'After creating `feature/x` locally, `git push` complains about no upstream. Fix?',
    choices: [
      '`git push -u origin feature/x` to set upstream tracking',
      '`git pull` creates upstream automatically always',
      '`git remote add upstream` is required for origin pushes',
      'Upstream only exists for `main`',
    ],
    correctIndex: 0,
    explanation:
      '`-u` links local branch to remote branch for future push/pull defaults.',
  },
  {
    id: 'git-force-with-lease',
    track: 'git',
    difficulty: 'mid',
    topics: ['remotes', 'safety'],
    scenario:
      'You rebased a feature branch and must update the remote PR branch. Safer than `--force`?',
    choices: [
      '`git push --force-with-lease` — fails if remote moved unexpectedly',
      '`git push --force` is always safer',
      '`git push --all` protects lease',
      'Force pushes are impossible on feature branches',
    ],
    correctIndex: 0,
    explanation:
      'Force-with-lease prevents clobbering others’ new commits on that branch.',
  },
  {
    id: 'git-ssh-https',
    track: 'git',
    difficulty: 'junior',
    topics: ['remotes', 'auth'],
    scenario:
      'CI fails authenticating to GitHub over HTTPS with expired tokens. Common durable approach for servers?',
    choices: [
      'Deploy keys / machine users / OIDC/app tokens appropriate to the host — avoid personal passwords',
      'Embed personal passwords in `.git/config` forever',
      'Disable auth on git remotes',
      'Only FTP remotes work in CI',
    ],
    correctIndex: 0,
    explanation:
      'Use scoped, rotatable credentials designed for automation.',
  },
  {
    id: 'git-gitignore',
    track: 'git',
    difficulty: 'mid',
    topics: ['ignore'],
    scenario:
      '`.env` was committed earlier. Adding it to `.gitignore` alone does not stop tracking. Why?',
    choices: [
      'Ignore rules apply to untracked files; remove from index with `git rm --cached .env`',
      '`.gitignore` deletes tracked files automatically',
      'You must rename `.env`',
      'Git cannot untrack files once committed ever',
    ],
    correctIndex: 0,
    explanation:
      'Untrack with `rm --cached`, commit, keep ignore rule for the future.',
  },
  {
    id: 'git-assume-unchanged',
    track: 'git',
    difficulty: 'junior',
    topics: ['ignore', 'local'],
    scenario:
      'You need local overrides to a tracked config without committing. Teams sometimes use?',
    choices: [
      'Skip-worktree / assume-unchanged flags, or better: local untracked override files documented by the project',
      'Commit to `main` privately',
      '`git hide`',
      'Edit objects in `.git/objects` manually',
    ],
    correctIndex: 0,
    explanation:
      'Prefer project-supported local override patterns; skip-worktree is a sharp tool.',
  },
  {
    id: 'git-tags-release',
    track: 'git',
    difficulty: 'mid',
    topics: ['tags', 'release'],
    scenario:
      'You need an annotated release tag `v1.2.0` and to publish it.',
    choices: [
      '`git tag -a v1.2.0 -m "..."` then `git push origin v1.2.0` (or `--tags` carefully)',
      'Tags always push with `git push` by default',
      '`git branch v1.2.0` is identical to annotated tags',
      'Lightweight tags cannot be pushed',
    ],
    correctIndex: 0,
    explanation:
      'Annotated tags store metadata; pushes of tags are explicit unless configured otherwise.',
  },
  {
    id: 'git-hooks-precommit',
    track: 'git',
    difficulty: 'mid',
    topics: ['hooks', 'tooling'],
    scenario:
      'The team wants lint/tests before each commit locally. Mechanism?',
    choices: [
      'Git hooks (e.g. pre-commit via Husky/lint-staged or `.git/hooks`)',
      'Only CI can run checks; hooks do not exist',
      '`git alias` replaces hooks',
      'Pre-commit hooks run on the server exclusively',
    ],
    correctIndex: 0,
    explanation:
      'Client-side hooks automate quality gates; CI remains the source of truth.',
  },
  {
    id: 'git-submodules',
    track: 'git',
    difficulty: 'senior',
    topics: ['submodules'],
    scenario:
      'A repo vendors another repo at a pinned SHA. After clone, the directory is empty. What’s missing?',
    choices: [
      'Initialize/update submodules (`git submodule update --init --recursive`) or clone with `--recurse-submodules`',
      'Submodules populate automatically always',
      '`git lfs pull` fetches submodules',
      'Empty folders mean the submodule was deleted permanently',
    ],
    correctIndex: 0,
    explanation:
      'Submodules need explicit init/update after clone.',
  },
  {
    id: 'git-subtree-vs-submodule',
    track: 'git',
    difficulty: 'mid',
    topics: ['submodules', 'subtree'],
    scenario:
      'You want third-party code in-tree with simpler workflows for contributors unfamiliar with submodules. Alternative often discussed?',
    choices: [
      'git subtree (or package managers / monorepos) instead of submodules when appropriate',
      'Submodules are always simpler than copying code',
      'Subtree requires submodules underneath',
      'Only `curl` into `vendor/` is supported by Git',
    ],
    correctIndex: 0,
    explanation:
      'Submodules pin external repos; subtrees/monorepos/packages trade differently for DX.',
  },
  {
    id: 'git-lfs',
    track: 'git',
    difficulty: 'junior',
    topics: ['lfs', 'assets'],
    scenario:
      'Designers commit 200MB PSD files and clones become huge. Industry approach?',
    choices: [
      'Git LFS (or artifact storage) for large binaries — not ordinary Git blobs long-term',
      'Base64 files into markdown',
      'Store binaries only on `main`',
      'Git automatically compresses PSDs to bytes',
    ],
    correctIndex: 0,
    explanation:
      'LFS stores pointers in Git and large content elsewhere.',
  },
  {
    id: 'git-sparse-checkout',
    track: 'git',
    difficulty: 'senior',
    topics: ['sparse-checkout', 'monorepo'],
    scenario:
      'A monorepo is enormous; you only need `apps/web`. Feature that limits working tree paths?',
    choices: [
      'Sparse checkout (and/or partial clone) to materialize a subset of paths',
      '`git clone --depth` filters folders by name automatically',
      '`gitignore` removes remote history for other folders',
      'Only separate remotes can limit paths',
    ],
    correctIndex: 0,
    explanation:
      'Sparse checkout controls which paths are present in the working tree.',
  },
  {
    id: 'git-shallow-clone',
    track: 'git',
    difficulty: 'mid',
    topics: ['clone', 'ci'],
    scenario:
      'CI only needs recent history for a build. Faster clone option?',
    choices: [
      'Shallow clone (`--depth`) / partial clone options appropriate to the CI system',
      'Full mirror clone is always fastest',
      '`git bundle` is required for CI',
      'Depth clones cannot run tests',
    ],
    correctIndex: 0,
    explanation:
      'Shallow clones reduce fetch size/time when full history is unnecessary.',
  },
  {
    id: 'git-three-way-merge',
    track: 'git',
    difficulty: 'mid',
    topics: ['merge', 'internals'],
    scenario:
      'Git merge uses a merge base. Conceptually what is compared?',
    choices: [
      'The common ancestor (merge base) plus the two branch tips (three-way merge)',
      'Only the two tips with no ancestor',
      'All commits in the reflog',
      'Working tree vs staging area only',
    ],
    correctIndex: 0,
    explanation:
      'Three-way merge considers both sides relative to their merge base.',
  },
  {
    id: 'git-ours-theirs',
    track: 'git',
    difficulty: 'mid',
    topics: ['conflicts', 'merge'],
    scenario:
      'During a merge conflict, you want to take the entire file version from the branch being merged in.',
    choices: [
      '`git checkout --theirs -- path` then `git add` (meaning carefully depends on merge vs rebase)',
      '`--ours/--theirs` meanings never flip in rebase',
      '`git rm` keeps theirs',
      'Only mergetool can choose sides',
    ],
    correctIndex: 0,
    explanation:
      'ours/theirs are easy to confuse especially in rebase — verify which side you mean.',
  },
  {
    id: 'git-rebase-ours-theirs',
    track: 'git',
    difficulty: 'mid',
    topics: ['rebase', 'conflicts'],
    scenario:
      'Why do people say ours/theirs feel “swapped” during rebase conflicts?',
    choices: [
      'While rebasing, “ours” is upstream you’re rebasing onto and “theirs” is the commit being replayed — opposite of many merge intuitions',
      'Git randomly assigns ours/theirs',
      'There is no ours/theirs during rebase',
      'ours always means your feature branch name',
    ],
    correctIndex: 0,
    explanation:
      'Learn the rebase conflict orientation before using checkout --ours/--theirs.',
  },
  {
    id: 'git-worktree',
    track: 'git',
    difficulty: 'junior',
    topics: ['worktree', 'workflow'],
    scenario:
      'You need to hotfix `main` while keeping a long-running feature worktree dirty. Git feature?',
    choices: [
      '`git worktree add` for a second working directory linked to the same repo',
      'Only a second `git clone` is possible',
      '`git stash` is the only parallel workflow',
      'Worktrees share the same working directory files',
    ],
    correctIndex: 0,
    explanation:
      'Worktrees allow multiple checkouts without extra full clones.',
  },
  {
    id: 'git-signing',
    track: 'git',
    difficulty: 'junior',
    topics: ['security', 'signing'],
    scenario:
      'The org requires verified commits on protected branches. What do developers set up?',
    choices: [
      'Commit signing (GPG/SSH) and host verification settings',
      'HTTPS remotes alone verify commit authors cryptographically',
      '`git config user.name` signs commits',
      'Signed tags replace signed commits always',
    ],
    correctIndex: 0,
    explanation:
      'Signed commits prove the committer key; platforms show “verified”.',
  },
  {
    id: 'git-protected-branch',
    track: 'git',
    difficulty: 'mid',
    topics: ['collaboration', 'workflow'],
    scenario:
      'Direct pushes to `main` are rejected by the host. Intended workflow?',
    choices: [
      'Open a PR/MR into `main` with required reviews/checks',
      'Disable networking and force push locally to the server object store',
      'Commit with `--no-verify` bypasses server rules',
      'Protected branches only block tags',
    ],
    correctIndex: 0,
    explanation:
      'Branch protection enforces review/CI on the hosting platform.',
  },
  {
    id: 'git-squash-merge',
    track: 'git',
    difficulty: 'mid',
    topics: ['merge', 'workflow'],
    scenario:
      'GitHub “Squash and merge” does what to feature branch commits?',
    choices: [
      'Creates a single new commit on the base branch from the PR diff (history on the PR branch may remain elsewhere)',
      'Replays each commit SHA unchanged onto main',
      'Deletes the remote repo',
      'Only updates tags',
    ],
    correctIndex: 0,
    explanation:
      'Squash merge collapses PR commits into one commit on the target.',
  },
  {
    id: 'git-rebase-merge-github',
    track: 'git',
    difficulty: 'mid',
    topics: ['merge', 'workflow'],
    scenario:
      '“Rebase and merge” on a host typically results in?',
    choices: [
      'Replaying PR commits onto the base for a linear history without a merge commit (SHAs may change)',
      'A merge commit with two parents always',
      'Discarding CI status forever',
      'Converting the repo to Mercurial',
    ],
    correctIndex: 0,
    explanation:
      'Host rebase-merge rewrites commits onto the target tip for linearity.',
  },
  {
    id: 'git-range-diff',
    track: 'git',
    difficulty: 'junior',
    topics: ['diff', 'review'],
    scenario:
      'You rebased a PR and reviewers want to see what changed versus the previous force-pushed version.',
    choices: [
      'Compare old/new tip SHAs (`git range-diff` / GitHub “compare” / salvage from reflog)',
      'Range diffs are impossible after rebase',
      'Only `git blame` shows rebase deltas',
      '`git gc` displays PR iterations',
    ],
    correctIndex: 0,
    explanation:
      'Force-push review relies on comparing previous SHAs still available remotely/locally.',
  },
  {
    id: 'git-diff-staged',
    track: 'git',
    difficulty: 'mid',
    topics: ['diff', 'staging'],
    scenario:
      'How do you review only what will be in the next commit?',
    choices: [
      '`git diff --staged` (or `--cached`)',
      '`git diff` alone shows only staged changes by default',
      '`git status -v` replaces diff',
      '`git show HEAD~5` shows the index',
    ],
    correctIndex: 0,
    explanation:
      '`git diff` is worktree vs index; `--staged` is index vs HEAD.',
  },
  {
    id: 'git-add-patch',
    track: 'git',
    difficulty: 'mid',
    topics: ['staging'],
    scenario:
      'A file has two unrelated edits; you want two commits. Technique?',
    choices: [
      '`git add -p` to stage hunks separately (or split in an IDE)',
      'You must edit in two clones',
      '`git commit --split` automatic',
      'Only soft reset can split hunks',
    ],
    correctIndex: 0,
    explanation:
      'Patch staging builds precise commits from mixed working tree changes.',
  },
  {
    id: 'git-restore-file',
    track: 'git',
    difficulty: 'mid',
    topics: ['undo', 'working-tree'],
    scenario:
      'You want to discard local unstaged edits to one tracked file (revert to HEAD).',
    choices: [
      '`git restore path/to/file` (or older `git checkout -- file`)',
      '`git clean path` for tracked edits',
      '`git revert path` without commits',
      '`git rm` keeps file contents from HEAD',
    ],
    correctIndex: 0,
    explanation:
      'Restore/checkout discards unstaged worktree changes for tracked paths.',
  },
  {
    id: 'git-commit-empty',
    track: 'git',
    difficulty: 'mid',
    topics: ['commits', 'ci'],
    scenario:
      'You need to trigger CI with an empty commit on a branch.',
    choices: [
      '`git commit --allow-empty -m "chore: bump ci"` then push',
      'Empty commits are forbidden by Git core',
      '`git push --empty`',
      '`git notes` triggers CI only',
    ],
    correctIndex: 0,
    explanation:
      '`--allow-empty` creates a commit without tree changes.',
  },
  {
    id: 'git-rerere',
    track: 'git',
    difficulty: 'senior',
    topics: ['conflicts', 'rerere'],
    scenario:
      'You resolve the same conflict repeatedly across rebases. Git feature that records resolutions?',
    choices: [
      '`rerere` (reuse recorded resolution) when enabled',
      '`git memcache`',
      '`git conflict-lock`',
      'Only mergetool templates persist resolutions',
    ],
    correctIndex: 0,
    explanation:
      'rerere caches conflict resolutions for recurring rebases/merges.',
  },
  {
    id: 'git-octopus',
    track: 'git',
    difficulty: 'mid',
    topics: ['merge'],
    scenario:
      'Merging more than two heads at once is called what kind of merge?',
    choices: [
      'Octopus merge (limited conflict handling)',
      'Crab merge',
      'Fast-forward only merge',
      'Orphan merge',
    ],
    correctIndex: 0,
    explanation:
      'Octopus merges multiple heads; many teams avoid it for complex conflicts.',
  },
  {
    id: 'git-orphan-branch',
    track: 'git',
    difficulty: 'junior',
    topics: ['branches'],
    scenario:
      'You need a branch with unrelated history (e.g., gh-pages style) from scratch.',
    choices: [
      '`git switch --orphan new-branch` then commit a fresh tree',
      '`git branch --empty` only',
      'Orphan branches are created by `git gc`',
      'You must delete `.git` to start unrelated history',
    ],
    correctIndex: 0,
    explanation:
      'Orphan checkouts start a branch with no parents.',
  },
  {
    id: 'git-attributes-eol',
    track: 'git',
    difficulty: 'mid',
    topics: ['attributes', 'line-endings'],
    scenario:
      'Windows and macOS collaborators churn diffs on every line due to CRLF/LF. Mitigation?',
    choices: [
      '`.gitattributes` text/eol settings (and consistent editor config)',
      'Disable merges',
      'Store all files as binary always',
      'Only `.gitignore` fixes EOL noise',
    ],
    correctIndex: 0,
    explanation:
      'Attributes normalize line endings and reduce cross-OS noise.',
  },
  {
    id: 'git-binary-diff',
    track: 'git',
    difficulty: 'mid',
    topics: ['diff', 'attributes'],
    scenario:
      'Git shows useless binary diffs for a custom file type. How do you mark it?',
    choices: [
      '`.gitattributes` with `binary` (or `-diff`) for those paths',
      '`git config binary true` globally for all files',
      'Rename to `.txt`',
      'Binary files cannot be attributed',
    ],
    correctIndex: 0,
    explanation:
      'Attributes control diff/merge behavior per path pattern.',
  },
  {
    id: 'git-cherry-pick-abort',
    track: 'git',
    difficulty: 'senior',
    topics: ['cherry-pick', 'undo'],
    scenario:
      'A cherry-pick hits conflicts; you decide to abandon it entirely.',
    choices: [
      '`git cherry-pick --abort`',
      '`git cherry-pick --quit` always restores pre-cherry-pick identically to abort',
      '`git reset --soft` is the only abort',
      '`git clean -xfd` aborts cherry-picks',
    ],
    correctIndex: 0,
    explanation:
      '`--abort` returns to the pre-cherry-pick state; `--quit` clears state without that guarantee.',
  },
  {
    id: 'git-rebase-abort',
    track: 'git',
    difficulty: 'mid',
    topics: ['rebase', 'undo'],
    scenario:
      'Mid-rebase conflicts look wrong; you want the branch as before the rebase started.',
    choices: [
      '`git rebase --abort`',
      '`git rebase --skip` aborts the whole rebase',
      '`git merge --abort` aborts rebases',
      '`git push --force` aborts local rebases',
    ],
    correctIndex: 0,
    explanation:
      '`--abort` cancels an in-progress rebase cleanly.',
  },
  {
    id: 'git-skip-rebase-commit',
    track: 'git',
    difficulty: 'mid',
    topics: ['rebase'],
    scenario:
      'During rebase, a commit is no longer needed and conflicts endlessly. Option to drop that commit?',
    choices: [
      '`git rebase --skip` (or edit the todo to `drop`)',
      '`--skip` finishes the entire rebase successfully always',
      'You cannot drop commits mid-rebase',
      '`--skip` pushes to origin',
    ],
    correctIndex: 0,
    explanation:
      'Skip drops the commit currently being applied; use carefully.',
  },
  {
    id: 'git-fix-vs-squash',
    track: 'git',
    difficulty: 'senior',
    topics: ['rebase', 'commits'],
    scenario:
      'In interactive rebase, difference between `fix` and `squash`?',
    choices: [
      'Both combine commits; `fix` discards the squashed commit’s message by default, `squash` prompts to combine messages',
      'They are identical aliases',
      '`fix` deletes files',
      '`squash` reorders remotes',
    ],
    correctIndex: 0,
    explanation:
      'fix vs squash differ mainly in commit message handling.',
  },
  {
    id: 'git-head-symbols',
    track: 'git',
    difficulty: 'mid',
    topics: ['revisions'],
    scenario:
      'What is `HEAD~3` versus `HEAD^2` in a merge commit?',
    choices: [
      '`~3` walks first parents three times; `^2` is the second parent of HEAD',
      '`~` and `^` are always identical',
      '`^2` means two days ago',
      '`HEAD~3` is a remote',
    ],
    correctIndex: 0,
    explanation:
      'Parent navigation operators select different commits in history graphs.',
  },
  {
    id: 'git-dual-remote',
    track: 'git',
    difficulty: 'mid',
    topics: ['remotes', 'forks'],
    scenario:
      'You have `origin` (fork) and `upstream` (canonical). Update local main from canonical?',
    choices: [
      '`git fetch upstream` then merge/rebase `upstream/main` into local `main`',
      '`git pull` always uses upstream if the folder is named upstream',
      'Forks cannot add a second remote',
      '`git remote rename` fetches objects',
    ],
    correctIndex: 0,
    explanation:
      'Multi-remote workflows fetch from upstream and push to origin by convention.',
  },
  {
    id: 'git-prune-remotes',
    track: 'git',
    difficulty: 'junior',
    topics: ['remotes', 'cleanup'],
    scenario:
      'Remote feature branches were deleted but still show under `git branch -r`. Cleanup?',
    choices: [
      '`git fetch --prune` (or set `fetch.prune`)',
      '`git gc` deletes remote-tracking branches',
      '`git clean -fd` prunes remotes',
      'Restarting the laptop prunes remotes',
    ],
    correctIndex: 0,
    explanation:
      'Prune removes stale remote-tracking refs after remote deletions.',
  },
  {
    id: 'git-describe',
    track: 'git',
    difficulty: 'senior',
    topics: ['tags', 'versioning'],
    scenario:
      'CI wants a human version string from the nearest tag plus commit distance.',
    choices: [
      '`git describe --tags` (options as needed)',
      '`git version` prints repo tags',
      '`git shortlog` describes tags',
      '`git blame` outputs semver',
    ],
    correctIndex: 0,
    explanation:
      '`describe` names commits relative to tags for build versions.',
  },
  {
    id: 'git-bundle',
    track: 'git',
    difficulty: 'mid',
    topics: ['transfer'],
    scenario:
      'You must sneakernet commits to an air-gapped machine. Git support?',
    choices: [
      '`git bundle` create/fetch to transport objects via a file',
      'Only USB copies of the entire `.git` without bundles work',
      '`git format-patch` cannot apply on the other side',
      'Air gaps require rewriting history to empty',
    ],
    correctIndex: 0,
    explanation:
      'Bundles package refs/objects for offline transport; patches are another option.',
  },
  {
    id: 'git-format-patch',
    track: 'git',
    difficulty: 'mid',
    topics: ['patch', 'email'],
    scenario:
      'A project accepts patches by email. Classic Git workflow pair?',
    choices: [
      '`git format-patch` + `git am` / `git apply`',
      '`git bundle` only',
      '`git stash` emails patches',
      '`git gui` is required',
    ],
    correctIndex: 0,
    explanation:
      'format-patch produces mbox patches; am applies them as commits.',
  },
  {
    id: 'git-security-forcepush-main',
    track: 'git',
    difficulty: 'junior',
    topics: ['safety', 'collaboration'],
    scenario:
      'Why do hosts block force-pushes to the default branch by default?',
    choices: [
      'Force-pushing default branches can destroy shared history and break clones/CI unexpectedly',
      'Force push makes repos larger',
      'Force push disables HTTPS',
      'Default branches cannot receive merges otherwise',
    ],
    correctIndex: 0,
    explanation:
      'Protecting default branches prevents catastrophic history rewrites.',
  },
];
