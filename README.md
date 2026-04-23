# Darwin + Web3AI Dual Podcast Skill Pack

This package contains two reusable Codex skills:

- `darwin-skill`: evaluates and optimizes skills with a rubric, iterative improvement loop, test prompts, git-backed keep/revert workflow, and optional result cards.
- `web3ai-dual-podcast`: plans, researches, and writes Chinese two-person Web3/AI/Crypto podcast content with A/B role separation, source discipline, density rules, and packaging formats.

## NPM Usage

Install the package:

```bash
npm install darwin-web3ai-pack
```

Then copy the bundled skills into the current project's `.agents/skills` directory:

```bash
npx darwin-web3ai-pack install
```

You can also install into another target path:

```bash
npx darwin-web3ai-pack install /path/to/target-project
```

To inspect the bundled skills:

```bash
npx darwin-web3ai-pack list
```

Restart the Codex session in the target project after copying, so the skill registry reloads.

## Local Development

From this package directory:

```bash
npm pack --dry-run
node bin/install.js list
node bin/install.js install /tmp/example-project
```

## Publish Flow

1. Create a dedicated GitHub repository for this directory, for example `darwin-web3ai-pack`.
2. Push this directory as the repo root.
3. Log in to npm with `npm login`.
4. Publish the package with `npm publish --access public`.
5. For later updates: bump `package.json` version, commit, tag, and run `npm publish` again.

## Expected Target Layout

```text
target-project/
  .agents/
    skills/
      darwin-skill/
        SKILL.md
        README.md
        assets/
        docs/
        scripts/
        templates/
      web3ai-dual-podcast/
        SKILL.md
        references/
        test-prompts.json
        darwin-results.tsv
```

## Invocation

Use natural language. The skills are triggered by their `SKILL.md` frontmatter descriptions.

Examples:

```text
优化这个 skill，按达尔文流程评分并改进
```

```text
用 WEB3AI 双人播客的方式，把这条新闻做成 12 分钟节目稿
```

```text
先做 B 版研究员备稿，再生成 A 版可播出双人稿
```

## Notes

- Keep each skill directory intact. The instructions reference local `references/`, `scripts/`, `assets/`, and `templates/` paths.
- `darwin-skill` expects git when it runs optimization loops. Use it inside a git repository when you want automatic commits, reverts, and score history.
- `web3ai-dual-podcast` may require live web verification for current market, regulatory, financing, role, price, or on-chain facts.
- If the target project already has a same-named skill, compare first and avoid overwriting local edits.
- If the npm package name is already taken, change the `name` field in `package.json` before publishing.
