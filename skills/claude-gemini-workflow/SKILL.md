---
name: claude-gemini-workflow
description: Split one job between Claude and Google Gemini 3.8 Flash (through OpenRouter in OpenCode) inside Ada. Use when the user asks to plan with one model and build or review with the other, get two independent opinions, build two parts in parallel, run a find-fix-recheck repair loop, or gate a release on two reviewers. Adapted from the Claude + Gemini Workflow Kit, with Gemini 3.8 Flash in the role the kit gives to "Gemini 4 Neon".
---

# Claude + Gemini 3.8 Flash in Ada

This skill gives Claude and Gemini 3.8 Flash different parts of one job. Ada runs both. Claude is the thread you are in. Gemini 3.8 Flash runs as an Ada-delegated subagent on the OpenCode provider, routed through OpenRouter.

Source: the free [Claude + Gemini Workflow Kit](https://github.com/earlyaidopters/gumroad-resources/tree/main/resources/claude-gemini-workflow-kit). The kit names its Gemini role "Neon" (Gemini 4 Neon). Here that role is always **Gemini 3.8 Flash**.

## One-time setup (user)

1. Install OpenCode 2.x and sign in to OpenRouter: run `opencode auth login` and pick OpenRouter.
2. Add the model to the `openrouter` provider in `~/.config/opencode/opencode.json`:

   ```json
   "provider": {
     "openrouter": {
       "models": {
         "google/gemini-3.8-flash": { "name": "Gemini 3.8 Flash (OpenRouter)" }
       }
     }
   }
   ```

3. In Ada, turn on OpenCode in **Settings → Providers**, then click **Refresh provider status**.
4. Check the model works: `opencode run -m openrouter/google/gemini-3.8-flash "Reply with OK"`.

OpenRouter bills per token. An OpenRouter workspace or key spend limit stops all calls until it resets or the user raises it. Never work around a limit.

## How to hand work to Gemini 3.8 Flash

- The user types `@gemini 3.8 flash` in the composer and picks the OpenCode entry. Ada puts `model:opencode/openrouter/google/gemini-3.8-flash` in the prompt. That tells you to delegate to it.
- Or you call `delegate_task` with `target: { providerInstanceId: "opencode", model: "openrouter/google/gemini-3.8-flash" }`. Check `orchestrator_capabilities` lists that model first. If the user named their OpenCode instance something else, use that instance id.
- Give each delegated task the handoff brief below. Wait for its reply. Then check the evidence yourself.
- If both models write code, give each one its own worktree or its own folder. Never let two agents edit the same files.
- A delegated subagent never gets more permission than this thread. Keep approval prompts on for the first run.

## Handoff brief

Fill this in for every handoff:

```text
From / to:        Claude -> Gemini 3.8 Flash (or the other way)
Goal:             one sentence, what "done" looks like
Inputs + version: files, commit, URLs, sample data
Boundaries:       folders it may touch; what it must not do
Return format:    exact shape of the reply
Evidence + stop:  show proof for every claimed action; mark BLOCKED if an input
                  or tool is missing; stop after 3 failed attempts; ask before
                  changing agreed scope
Open questions:   anything the user must decide
```

## The eight workflows

| # | Workflow | Claude | Gemini 3.8 Flash |
| - | -------- | ------ | ---------------- |
| 1 | Committee review | Leads. Runs persona reviewers on the site and merges their top objections. | Optional extra reviewer. |
| 2 | Independent opinions | Opus answers in its own thread. | Answers the same question in a separate thread. Compare only after both reply. |
| 3 | Plan, then build | Fable (or Opus) plans data model, stages and edge cases. | Builds only the approved first slice. |
| 4 | Parallel build | Sonnet builds piece B in its own folder. | Builds piece A in its own folder. Both follow one shared format. |
| 5 | Model by input | Reads transcript, comments and text. | Reads long or visual input (screens, video frames, big files) and logs findings. |
| 6 | Repair loop | Opus fixes the issues. | Finds issues, then re-runs the exact same check after the fix. |
| 7 | Lead delegates | Sonnet sizes and prices. Opus researches. | Leads and merges the results. |
| 8 | Gatekeeper | Opus reviews the build. | Reviews the same build with swapped scope. Release waits until both pass the same build. |

Ready-to-paste prompts are in [prompts.md](prompts.md).

## Rules

- Start with one workflow and a harmless sample input.
- Never deploy or change production. Only the user decides to publish.
- Record each check: workflow and attempt, input or version, conditions, expected, observed, evidence, verdict (pass, fail or blocked), and who owns the next step.
- To confirm which model did a step, read the model label on each thread or subagent card.
