# Model Selection for Software Engineering

Last verified: 2026-07-26

Claude Code and Codex are **agent harnesses**: they manage repository context,
tools, permissions, execution, and feedback. Claude Fable/Opus/Sonnet and
GPT-5.6 Sol/Terra/Luna are **models** that run inside a product or API. Select
the harness for the environment and controls; select the model for task
difficulty, latency, cost, and failure behavior.

## The routing rule

```mermaid
flowchart TD
    A[Classify the task] --> B{Long-horizon and unusually hard?}
    B -- Yes --> C{Claude or OpenAI surface?}
    C -- Claude --> D[Fable 5 with checkpoints]
    C -- OpenAI --> E[GPT-5.6 Sol]
    B -- No --> F{Complex multi-file or high-stakes?}
    F -- Yes --> G[Opus 5 or GPT-5.6 Sol]
    F -- No --> H{Daily implementation and review?}
    H -- Yes --> I[Sonnet 5 or GPT-5.6 Terra]
    H -- No --> J[Sonnet 5 at bounded effort or GPT-5.6 Luna]
    D --> K[Run the frozen evaluation set]
    E --> K
    G --> K
    I --> K
    J --> K
```

This is a starting policy, not a benchmark result. Promote or demote a model
only after running representative tasks with the same prompt, tools,
permissions, environment, and scoring rubric.

## Claude model routing

| Model | Good starting use | Important operating rule |
|---|---|---|
| `claude-fable-5` | Hardest long-running, ambiguous, multi-stage agent work | Use long timeouts, progress checkpoints, durable state, and explicit stop conditions. Fable uses adaptive thinking; do not send `budget_tokens`. |
| `claude-opus-5` | Complex agentic coding, architecture, difficult debugging, and enterprise workflows | A strong default for high-complexity coding. Tune scope, output verbosity, subagent use, and evidence requirements instead of requesting hidden reasoning. |
| `claude-sonnet-5` | Daily coding where speed and capability both matter | Use for normal feature work, tests, review, and iterative debugging; escalate only when evidence shows it is insufficient. |

In Claude Code, inspect the available models with `/model`. The aliases
`opus` and `sonnet` currently map to Opus 5 and Sonnet 5 on the Anthropic API,
but mappings can differ by cloud provider and can change. Use a full model ID
when reproducibility matters:

```powershell
claude --model claude-opus-5
claude --model claude-fable-5
```

Only choose Fable when the account/provider exposes it and the task benefits
from long-horizon persistence. It is not a blanket replacement for Opus or
Sonnet.

This guide intentionally routes current Claude work through the Claude 5
families shown in the user's active surface. For small tasks, use Sonnet 5 with
bounded effort, a narrow scope, and programmatic checks rather than assuming a
separate fast-tier model is available. Provider and organization allowlists can
change what `/model` displays.

### Fable refusal and recovery path

Fable 5 and Opus 5 can return an HTTP 200 response whose
`stop_reason` is `refusal`. Treat that as a typed outcome:

1. Do not parse the response as normal task output.
2. Log the model, request ID, refusal outcome, and safe task context.
3. Check whether the request can be narrowed or clarified without bypassing a
   safety boundary.
4. Use the documented fallback policy only for an allowed workload.
5. Escalate repeated or safety-sensitive failures to a human.

## OpenAI model routing

| Model | Good starting use | Important operating rule |
|---|---|---|
| `gpt-5.6-sol` | Hardest professional work, deep repository reasoning, complex debugging, security review | The alias `gpt-5.6` currently points to Sol. Use the explicit ID in reproducible examples. Start at the lowest reasoning effort that passes the evaluation set. |
| `gpt-5.6-terra` | Balanced daily agent work | Prefer when Sol's additional capability does not improve the measured result enough to justify latency or cost. |
| `gpt-5.6-luna` | Efficient, high-volume, bounded work | Use strong schemas and automated verification; escalate difficult failures rather than adding uncontrolled retries. |

For new tool-using applications, use the Responses API. Persist reasoning only
when the workflow and privacy policy require it. Optional features such as
multi-agent orchestration, programmatic tool calling, explicit caching, and Pro
mode should be adopted one at a time and evaluated; they are not universal
defaults.

GPT-5.6 access in Codex requires a current client. OpenAI's current support
article lists Codex CLI 0.144.0 and Codex app 26.707.30751 as minimum versions.
Update first, then use the product model selector or an explicit CLI model:

```powershell
npm install -g @openai/codex@latest
codex --model gpt-5.6-sol
```

Minimal API example:

```js
import OpenAI from "openai";

const client = new OpenAI();
const response = await client.responses.create({
  model: "gpt-5.6-sol",
  reasoning: { effort: "medium" },
  input: "Inspect the supplied evidence, identify the smallest safe fix, run the declared checks, and report residual risk."
});

console.log(response.output_text);
```

## Route by task, not prestige

| Software-engineering case | Start here | Escalate when |
|---|---|---|
| Rename, formatting, mechanical migration | Sonnet 5 at bounded effort or Luna | Validation finds semantic ambiguity |
| Typical feature with clear tests | Sonnet 5 or Terra | Repeated failures survive a clean retry with better context |
| Unknown cross-service race | Opus 5 or Sol | The investigation becomes unusually long-horizon or ambiguous |
| Large autonomous repository migration | Opus 5 or Sol with checkpoints | Use Fable only when the longer run and recovery design are justified |
| Security-sensitive review | Opus 5 or Sol, fresh reviewer context | Human specialist for consequential findings and release approval |
| Bulk classification or test generation | Sonnet 5 at bounded effort or Luna | Sampled quality falls below the frozen threshold |

Never route by “newest” or “most powerful” alone. A professional decision
records:

- task class and risk;
- harness, model ID, effort, and version/date;
- why this model is the smallest credible choice;
- timeout, retry, permission, and cost budgets;
- fallback and escalation rule;
- evaluation-set result and residual risks.

## Prompt adaptation

Keep the engineering contract stable across models:

```text
Goal:
Fix the duplicate refresh race without changing the public API.

Context:
Read AGENTS.md or CLAUDE.md, reproduce the failure, and trace the refresh path.

Constraints:
No new dependency. Never log tokens. Keep the patch within the auth client and tests.

Verification:
The old implementation must fail the regression test. The patch must pass
concurrency, refresh-failure, secret-log, lint, and integration checks.

Output:
Changed files, root cause, commands and exit codes, evidence, assumptions,
residual risk, and rollback note.
```

Then add only model-specific controls:

- **Fable 5:** checkpoint cadence, durable state location, maximum wall time,
  stop conditions, and recovery behavior.
- **Opus 5:** explicit scope, desired output detail, and whether independent
  subagents are allowed.
- **GPT-5.6 Sol:** explicit reasoning effort, tool boundaries, and response
  schema when programmatic consumption matters.
- **Terra/Sonnet:** a clear escalation rule after a bounded number of
  evidence-backed attempts.
- **Luna/bounded Sonnet:** narrow task shape, deterministic schema, sampling plan, and
  programmatic verifier.

Ask for conclusions and evidence, not private chain-of-thought. Useful outputs
are hypotheses, tests, citations, diffs, commands, exit codes, and known risks.

## Migration checklist

Before changing a team default:

1. Freeze 10–20 representative tasks, including failures and edge cases.
2. Record the current prompt, model, effort, tools, permissions, and environment.
3. Run the candidate with identical inputs and a blinded rubric where possible.
4. Compare task success, human corrections, verified-result time, latency, cost,
   safety outcomes, and evidence completeness.
5. Inspect regressions by task class instead of trusting one aggregate score.
6. Pilot on reversible work, document fallback, and monitor production outcomes.
7. Update `AGENTS.md`, `CLAUDE.md`, CI, and runbooks only after the policy passes.

## Primary references

See [`SOURCES.md`](SOURCES.md) for the dated official model catalog, Claude Code
model configuration, Fable/Opus prompting guides, refusal behavior, GPT-5.6
model guidance, and Codex client requirements.
