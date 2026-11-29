# Prompts: Claude + Gemini 3.8 Flash

Paste these into an Ada thread running Claude. `@Gemini` means the Gemini 3.8 Flash model mention (type `@gemini 3.8 flash` and pick the OpenCode entry).

## Starter

Help me set up Claude and @Gemini for one project in this Ada workspace. First ask what I want to build. Confirm OpenCode shows Gemini 3.8 Flash in Settings → Providers. Then give one model a small planning task and pass its finished brief to the other model for a separate build or review. Show me which model handled each step. Ask me to approve the roles and the handoff before either model changes any files.

## 1. Committee review

Review our website as a small committee of user personas. Each reviewer quotes the exact page text it reacts to and marks any invented visitor quote as SIMULATED. Return at most three objections in total, ranked.

## 2. Independent opinions

Give the same brief to @opus and @Gemini in separate threads. Do not show either the other's answer. Here are five customer interviews. We can only build one of these two features this month. Each model picks one and quotes the exact line that decided it. Compare the answers only after both reply.

## 3. Plan, then build

Plan the architecture for this drag and drop board before any code is written. Define the data model, state updates and edge cases. When I approve the plan, hand only the first slice to @Gemini to build: move a card from To do to Doing and keep it there after a refresh.

## 4. Build two pieces in parallel

Use this shared format for clip start and end times: `start_seconds` and `end_seconds` in decimal seconds, with 0 <= start < end <= 30. Ask @Gemini to build the clip picker screen and only touch the interface folder. Ask @sonnet to build the clip exporter in its own folder at the same time. Each one gets its own worktree.

## 5. Pick the model by the input

Ask @Gemini to log every visual change, cut and pacing shift in the first 60 seconds of this video. Then pair those notes with the transcript yourself.

## 6. Repair loop

Ask @Gemini to capture the order page in light and dark mode at 390 px width and flag any text below 4.5:1 contrast. Ask @opus to fix what it found. Then ask @Gemini to rerun the exact same check. Stop after three failed rounds and show me the evidence.

## 7. Let the lead delegate

Ask @Gemini to lead a 3D mock-up of my new studio from these room photos. It delegates furniture sizing and the budget to @sonnet and research to @opus, then updates the layout to fit.

## 8. Gatekeeper

Ask @opus and @Gemini to each review the same build on the test URL for broken links, missing files and security issues across the whole sign-up journey. Swap their scopes for a second pass. Hold the release until both pass the same build. Do not deploy anything.
