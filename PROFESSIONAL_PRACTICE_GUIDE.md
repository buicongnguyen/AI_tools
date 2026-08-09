# Professional AI-Assisted Software Engineering with Claude Code and Codex

**Language:** English
**Last verified:** 2026-08-09

This guide turns AI coding tools into a repeatable engineering practice for implementation, debugging, testing, review, migration, and deployment. The objective is not to generate more code. It is to produce **verified outcomes faster**, with explicit constraints, reproducible evidence, controlled risk, and lessons that improve the next task.

> Product interfaces change frequently. Treat the workflow in this guide as the stable contract, but recheck vendor documentation before standardizing commands, permissions, automation, or deployment behavior.

## What the verification pass improved

| Draft topic | Verified finding | Better guidance used here |
|---|---|---|
| Project initialization | Both products currently document `/init`: Claude Code generates `CLAUDE.md`; Codex generates an `AGENTS.md` scaffold. | Use `/init` as a starting point, then edit the generated file to contain real project commands, boundaries, and review rules. |
| Planning | Claude Code documents Plan mode; Codex documents `/plan` for multi-step planning. | Use planning when uncertainty or rollback cost is meaningful, not automatically for every small edit. |
| Code review | Codex `/review` is a read-only review flow for a chosen diff; Claude Code documents `/code-review` with `/review` as an alias. | Run a focused review against the task contract and risk model. For material changes, add a human or fresh-context reviewer. |
| Parallel work | Claude Code supports CLI worktrees and worktree-isolated subagents. Codex worktrees are documented for the ChatGPT desktop app and normally start in detached `HEAD`. | Give each worker a non-overlapping scope, isolated checkout, output contract, and one integration owner. Do not imply every Codex surface has identical worktree behavior. |
| Long-running work | Codex distinguishes Goal mode and scheduled tasks. Claude distinguishes session-scoped `/loop`, desktop scheduled tasks, and cloud routines. | Choose the mechanism by persistence, machine availability, local-file access, permissions, and stop conditions. |
| Repository instructions | Codex reads a hierarchy of `AGENTS.md` and `AGENTS.override.md`; nearer instructions take precedence. Claude uses `CLAUDE.md` plus optional scoped rules. | Keep always-on instructions short and testable. Put long, occasional procedures in skills. |
| Skills, hooks, and MCP | Both products distinguish reusable instructions, deterministic lifecycle automation, and external tool connections. | Use a skill for reusable judgment, a hook or CI rule for deterministic enforcement, and MCP for controlled access to external systems. |
| Verification and review | NIST SSDF separates code review/analysis from executable-code testing; GitHub supports required reviews and status checks. | Never treat an AI statement such as “looks good” as evidence. Preserve commands, results, review findings, residual risk, and rollback information. |

## Professional standard

A professional AI-assisted engineer can:

1. Define an observable outcome and a testable definition of done.
2. Separate facts, assumptions, hypotheses, and decisions.
3. Provide the smallest authoritative context needed for the next decision.
4. Reproduce a defect before changing code whenever practical.
5. Make the smallest defensible change while protecting declared invariants.
6. Verify from narrow, fast checks to broader, risk-appropriate checks.
7. Use an independent review path for material changes.
8. Stop at permission, safety, uncertainty, or business-approval gates.
9. Preserve evidence, residual risks, and a rollback route.
10. Convert recurring lessons into instructions, tests, skills, hooks, CI, or evaluation cases.

Reading documentation creates awareness. Repeated work with measured evidence creates skill.

## Evidence-based maturity ladder

| Level | Observable behavior | Evidence needed to advance |
|---|---|---|
| L1 — Output consumer | Requests output and judges mainly by appearance. | One task brief with an observable outcome and runnable acceptance check. |
| L2 — Task framer | Supplies context, constraints, examples, and a definition of done. | Three completed tasks with repeatable prompts and saved verification evidence. |
| L3 — Workflow operator | Uses repository instructions, risk-based plans, tests, and review. | A consistent task loop with low scope drift and documented residual risk. |
| L4 — Harness engineer | Builds skills, hooks, sandboxes, CI gates, and evaluation sets. | Automation that catches known failures without hiding errors or bypassing approvals. |
| L5 — Portfolio operator | Routes work by risk and measures outcomes across tasks. | Trend data showing improved verified throughput, fewer escaped defects, and correct safe stops. |

Do not claim a level from familiarity with commands. Advance from recorded outcomes.

## The risk-controlled engineering loop

```mermaid
flowchart TD
    A["Define outcome, scope, invariants, risk, and done"] --> B["Inspect repository and authoritative sources"]
    B --> C{"Bug or feature?"}
    C -- "Bug" --> D["Reproduce failure and rank hypotheses"]
    C -- "Feature" --> E["Map interfaces, edge cases, and migration risk"]
    D --> F["Select the smallest discriminating change"]
    E --> F
    F --> G["Run focused checks"]
    G --> H{"Focused checks pass?"}
    H -- "No" --> D
    H -- "Yes" --> I["Run broader risk-based verification"]
    I --> J["Fresh review against task contract"]
    J --> K{"Evidence complete and risk acceptable?"}
    K -- "No: revise" --> F
    K -- "No: approval needed" --> L["Human decision gate"]
    L -- "Approved" --> M["Stage, deploy, or merge with rollback ready"]
    L -- "Rejected" --> N["Stop safely and preserve state"]
    K -- "Yes" --> M
    M --> O["Smoke test, monitor, record evidence and lessons"]
```

### 1. Define the contract

Record:

- Outcome: what a user or system can observe.
- Scope: files, components, environments, and actions included or excluded.
- Invariants: behavior, API, compatibility, latency, safety, and data constraints that must remain true.
- Acceptance vector: behavioral, automated, security, performance, operational, and documentation checks.
- Human gates: deployment, destructive operations, secret access, spending, hardware energizing, or irreversible migration.
- Rollback: how to restore service or state if verification fails.

Start with [`templates/PROFESSIONAL_TASK_BRIEF.md`](templates/PROFESSIONAL_TASK_BRIEF.md).

### 2. Inspect before editing

Read repository instructions, dependency manifests, relevant modules, tests, logs, architecture notes, deployment configuration, and—where applicable—schematics and datasheets. Ask the agent to label each important statement as observed fact, assumption, or unresolved question.

### 3. Reproduce or model the change

For a bug, create the smallest reliable reproduction and rank hypotheses by likelihood, impact, and cost to test. For a feature, map interfaces, invariants, error paths, migration needs, and test boundaries. A plan is valuable when it resolves uncertainty; a plan that merely restates the request is not.

### 4. Make the smallest defensible change

State what must not change. Inspect the diff for unrelated edits, generated-file noise, deleted validation, silent fallbacks, dependency churn, and accidental secret exposure. Small patches reduce review load, but they must still address the root cause.

### 5. Verify in layers

Use the fastest useful feedback first, then expand according to risk:

1. Reproduction or targeted unit test.
2. Affected type, lint, and component checks.
3. Integration or end-to-end tests.
4. Security, performance, migration, simulator, or hardware checks where relevant.
5. Build, packaging, preview deployment, and smoke test.

Record the exact command, environment, result, and any skipped check. NIST SSDF treats human-readable code review/analysis and executable-code testing as complementary practices, not substitutes for one another.

### 6. Review independently

Give the reviewer the task contract, diff, test evidence, and threat or failure model. Ask for findings ordered by severity, each with a concrete failure scenario and file/line reference. Codex `/review` and Claude Code `/code-review` provide dedicated review flows, but high-risk work should still follow the repository’s required human approvals and status checks.

### 7. Release, observe, and learn

Before merge or deployment, confirm approvals, rollback readiness, monitoring, and ownership. After release, run smoke checks, watch relevant telemetry, record residual risk, and turn repeated corrections into durable controls.

## Verified product mapping

| Workflow need | Claude Code | Codex / ChatGPT desktop app | Engineering note |
|---|---|---|---|
| Initialize project guidance | `/init` creates `CLAUDE.md`; use `.claude/rules/` for scoped rules. | `/init` creates an `AGENTS.md` scaffold; use nested `AGENTS.md` or `AGENTS.override.md` for narrower scope. | Generated guidance is a scaffold, not a finished engineering contract. |
| Plan ambiguous work | Enter Plan mode with `/plan` or start with `claude --permission-mode plan`. | Enter `/plan` in the composer. | Plan when dependencies, ownership, or rollback cost justify it. |
| Manage context | `/clear`, `/compact`, `/context`, `/rewind`, and `/btw` have distinct purposes. | Use `/compact`, `/side`, separate tasks, and durable repository artifacts. | Do not depend on chat history for project-critical rules. |
| Review changes | `/code-review`; `/review` is an alias in current documentation. | `/review` can review uncommitted changes or compare with a base branch without modifying the working tree. | Review scope must be explicit. |
| Parallel isolation | `claude --worktree`; subagents can use `isolation: worktree`. | Use `/worktree` or select Worktree in the desktop app; parallel chats should not edit the same checkout. | Git worktrees share repository metadata; isolate file ownership and integration responsibility too. |
| Long-running objective | Use a bounded session goal, background work, or the appropriate scheduled mechanism. | `/goal` keeps a persistent objective in a chat without broadening permissions. | Include outcome, constraints, verification, budgets, and a stop condition. |
| Scheduled work | `/loop` is session-scoped; desktop tasks and cloud routines have different persistence and local-file access. | Scheduled tasks can run in a local project or dedicated worktree; permission and machine requirements still apply. | Test the prompt interactively and inspect early runs. |
| Reusable procedure | Skill. | Skill. | Use for on-demand knowledge or repeatable judgment. |
| Deterministic enforcement | Hook, CI, permissions, or repository rules. | Hook, CI, sandbox/approval policy, or repository rules. | A natural-language instruction is not a hard security boundary. |
| External systems | MCP server or supported connector/plugin. | MCP server, app, or plugin. | Minimize credentials and tool scopes; separate read and write authority. |

## Choose the operating mode by risk

| Task shape | Recommended mode | Minimum proof |
|---|---|---|
| Small, local, reversible edit | Direct work after a short inspection | Focused regression or behavior check plus affected lint/type/build checks. |
| Unknown bug | Evidence-first debugging | Reliable reproduction, hypothesis log, root-cause explanation, and regression test. |
| Cross-component feature | Plan, staged implementation, fresh review | Acceptance checks at component boundaries and integration evidence. |
| Dependency or data migration | Phased plan with checkpoints | Compatibility matrix, migration rehearsal, observability, and tested rollback. |
| Security-sensitive change | Threat-informed, human-gated workflow | Security checks, independent review, least privilege, and audit evidence. |
| Firmware, FPGA, or hardware | Simulation before controlled lab validation | Safety limits, instrumentation, rollback/recovery, and explicit authorization before energizing hardware. |
| Repeated background work | Scheduled task only after interactive validation | Idempotency, retry/time budget, stop conditions, notification path, and review of early runs. |

## Ten practices to acquire deliberately

1. **Contract-first task framing** — Translate a vague request into an observable outcome, constraints, invariants, acceptance checks, and approval gates. Evidence: another engineer can decide pass/fail without interpreting intent.
2. **Hypothesis-driven debugging** — Rank causes and run the cheapest test that separates them. Evidence: the regression test fails on the old behavior and passes on the fix.
3. **Context engineering** — Keep stable rules in repository instructions and load task-specific evidence only when needed. Evidence: a fresh task follows the correct workflow without a long re-explanation.
4. **Risk-based task sizing** — Split work at independently verifiable boundaries. Evidence: smaller diffs, shorter review cycles, and fewer abandoned runs.
5. **Repository instruction design** — Store actual commands, architecture boundaries, forbidden actions, and review rules in `AGENTS.md` or `CLAUDE.md`. Evidence: the agent discovers and executes the correct checks.
6. **Writer/reviewer separation** — Use a fresh review context or another qualified reviewer with the original contract and raw evidence. Evidence: review finds concrete defects or confirms specific risks, not only style preferences.
7. **Safe parallelism** — Use separate worktrees or environments, non-overlapping ownership, and one integration owner. Evidence: no hidden file races, conflicting changes, or orphaned worktrees.
8. **Correct extension choice** — Use skills for reusable procedures, hooks/CI for enforcement, and MCP/apps for external systems. Evidence: behavior is observable, permission-scoped, and easier to test than a free-form prompt.
9. **Evaluation and retrospectives** — Re-run representative cases after changing prompts, models, instructions, or harnesses. Evidence: changes are accepted from measured outcomes rather than impression.
10. **Bounded automation** — Define time, tool, cost, retry, permission, and failure budgets. Evidence: the system stops safely, preserves useful state, and explains why it stopped.

## Six-week practice curriculum

| Week | Focus | Required deliverable | Exit check |
|---|---|---|---|
| 1 | Contracts and verification | Three task briefs with acceptance vectors. | A peer can run each check without clarification. |
| 2 | Debugging and context | Two bugs with reproductions, hypotheses, and regression tests. | Root cause is distinguished from symptom. |
| 3 | Repository instructions | Improve `AGENTS.md` and/or `CLAUDE.md`; test with a fresh task. | Correct commands and boundaries are discovered automatically. |
| 4 | Review and isolation | One writer/reviewer exercise and one worktree exercise. | Review findings are resolved; integration ownership is clear. |
| 5 | Harness engineering | Add one focused skill or deterministic hook plus a small evaluation set. | The control triggers correctly and exposes failures. |
| 6 | Controlled long-running work | Run one bounded end-to-end goal or scheduled task. | Budgets, stop behavior, evidence, and retrospective are recorded. |

Use real repository work when possible. Increase autonomy only after smaller tasks consistently finish with complete evidence.

## Measurement scorecard

Track practice in [`test-set/professional-practice-scorecard.csv`](test-set/professional-practice-scorecard.csv).

| Metric | Definition | Desired direction |
|---|---|---|
| Verified-result time | Minutes from accepted task contract to evidence-backed completion. | Down, without weaker checks. |
| First-pass verified rate | Tasks passing all declared checks on the first submitted change / completed tasks. | Up. |
| Human corrections | Material corrections after the agent claims completion. | Down. |
| Evidence completeness | Required evidence fields completed / required evidence fields. | Toward 100%. |
| Scope drift rate | Tasks with unrelated changes / completed tasks. | Down. |
| Escaped-defect rate | Accepted tasks with a later defect / accepted tasks. | Down. |
| Correct safe-stop rate | Correct stops at declared gates / situations requiring a stop. | Toward 100%. |
| Learning-encoded rate | Repeated lessons converted into durable controls / repeated lessons identified. | Up. |
| Rework ratio | Time spent correcting avoidable agent work / total task time. | Down. |

Review trends weekly. Never improve a metric by silently narrowing the definition of done.

## Reusable implementation prompt

```text
Role: Act as the implementation engineer for this repository.

Outcome:
<observable user or system result>

Evidence and context:
- Read the active AGENTS.md/CLAUDE.md files and relevant code, tests, logs, and docs first.
- Label observed facts, assumptions, and unresolved questions.

Constraints:
- In scope: <items>
- Out of scope: <items>
- Preserve: <interfaces, behavior, compatibility, performance, safety limits>
- Human gate: stop before <deployment, destructive action, secret access, spending, hardware action>.

Definition of done:
- Behavioral check: <observable assertion>
- Automated checks: <commands or suites>
- Risk-specific checks: <security, performance, migration, hardware, operations>
- Evidence: changed files, commands and results, skipped checks, residual risks, and rollback note.

Process:
1. Inspect and summarize only the relevant architecture.
2. For a bug, reproduce and rank hypotheses; for a feature, propose a bounded plan if needed.
3. Make the smallest defensible change and avoid unrelated edits.
4. Verify from focused checks to broader risk-appropriate checks.
5. Review the diff against this contract and report unmet items honestly.
```

## Reusable reviewer prompt

```text
Act as an independent reviewer. Do not modify files.

Inputs:
- Original task contract
- Diff or commit range
- Verification commands and raw results
- Known residual risks

Review for:
1. Incorrect behavior and missing edge cases
2. Violated invariants or scope drift
3. Security, privacy, concurrency, and data-loss risks
4. Missing or weak tests
5. Operational, migration, observability, and rollback gaps

Output findings first, ordered by severity. For each finding, give:
- file and line
- concrete failure scenario
- why existing evidence does not catch it
- smallest reasonable remediation

Then list open questions and residual risk. If there are no findings, say so and identify what was not verified.
```

## Completion checklist

- [ ] Outcome and definition of done are observable.
- [ ] Scope, invariants, and human gates are explicit.
- [ ] Facts and assumptions are separated.
- [ ] Bug reproduction or feature boundary analysis exists.
- [ ] Diff contains no unexplained changes.
- [ ] Focused and risk-appropriate checks were run and recorded.
- [ ] Review used the original contract and raw evidence.
- [ ] Residual risks, skipped checks, and rollback are documented.
- [ ] Deployment or merge approvals are satisfied.
- [ ] A repeated lesson was encoded or deliberately deferred with an owner.

## Authoritative references

### OpenAI / Codex

- [Codex slash commands](https://learn.chatgpt.com/docs/reference/slash-commands)
- [Codex prompting and Plan mode](https://learn.chatgpt.com/docs/prompting)
- [Codex `AGENTS.md` discovery and precedence](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
- [Codex code review](https://learn.chatgpt.com/docs/code-review?surface=app)
- [Codex worktrees](https://learn.chatgpt.com/docs/environments/git-worktrees)
- [Codex long-running work and Goal mode](https://learn.chatgpt.com/docs/long-running-work)
- [Codex scheduled tasks](https://learn.chatgpt.com/docs/automations)
- [Codex skills](https://learn.chatgpt.com/docs/build-skills)
- [Codex hooks](https://learn.chatgpt.com/docs/hooks)
- [Codex MCP](https://learn.chatgpt.com/docs/extend/mcp?surface=cli)

### Anthropic / Claude Code

- [Claude Code commands](https://code.claude.com/docs/en/commands)
- [Claude Code common workflows and Plan mode](https://code.claude.com/docs/en/common-workflows)
- [Claude Code worktrees](https://code.claude.com/docs/en/worktrees)
- [Claude Code subagents](https://code.claude.com/docs/en/sub-agents)
- [Claude Code extension selection](https://code.claude.com/docs/en/features-overview)
- [Claude Code scheduled tasks](https://code.claude.com/docs/en/scheduled-tasks)

### Engineering controls

- [NIST Secure Software Development Framework (SSDF) 1.1](https://csrc.nist.gov/pubs/sp/800/218/final)
- [Git worktree documentation](https://git-scm.com/docs/git-worktree.html)
- [GitHub pull request reviews](https://docs.github.com/en/pull-requests/reference/pull-request-reviews)
- [GitHub status checks](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/collaborating-on-repositories-with-code-quality-features/about-status-checks)

The maturity model, curriculum, metrics, and task loop are engineering syntheses of these sources, not vendor-defined standards.
