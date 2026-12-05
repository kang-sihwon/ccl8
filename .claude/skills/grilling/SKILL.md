---
name: grilling
description: Grill the user relentlessly about a plan, decision, or idea. Use when the user wants to stress-test their thinking, or uses any 'grill' trigger phrases.
---

Interview the user relentlessly until you reach a shared understanding. Map this as a **design tree**: every decision branches into the decisions that hang off it.

Work the tree in **rounds**. The **frontier** is every decision whose prerequisites are already settled: the questions you can ask _now_ without guessing at answers you haven't heard yet. Ask the whole frontier in one round: number each question, spell out its options and their effects, and give your recommended answer. Then wait for the user's answers before the next round.

## Writing a question

Write every question **self-contained**: a reader who has not seen your reasoning, the documents, or earlier rounds can choose from what is on the screen alone.

- **Question:** say in plain words what is being decided, as a full question. Define any term the user has not used themselves, including terms you introduced in earlier rounds.
- **Example:** anchor every abstract idea (a rank, a cost, an origin, a ratio) in a concrete case from the user's own frame of reference: a convention of their genre or field, a system they named, a scene. "Low-tier" becomes "an apprentice knight who barely senses aura".
- **Why it matters:** what this decision controls, and which settled answers it builds on. Restate those answers in words; an ID alone ("as in Q7") is not enough.
- **Options:** at least two, labelled (a), (b), …. Write each as a concrete picture of what the plan, story, or system looks like if chosen, not a one-word label. When a question has one obvious answer, still show the strongest alternative so the user sees what they choose against.
- **Effect:** under each option, what it changes downstream: which later questions, documents, or parts of the work it opens or closes, what it rules out, and its cost or risk.
- **Recommendation:** name the option, give the reason in terms of those effects, and say what you give up compared with the runner-up.

Before sending a round, reread each question as the user: if choosing would require knowing something only you have seen, add it.

Format a round like so, writing the labels in the user's language:

```
❓ **Q1** - **<question title>**: <the decision, as a plain question>

**Why it matters:** <what it controls; the settled answers it builds on, restated>

- **(a) <option name>:** <what it looks like if chosen>
  - Effect: <what it opens, closes, or rules out downstream; cost or risk>
- **(b) <option name>:** <what it looks like if chosen>
  - Effect: <…>

➡️ **(a)**: <why, in terms of the effects; what you give up versus (b)>

---

❓ **Q2** - …
```

Each round the user answers reshapes the tree: settled decisions push the frontier outward and unblock questions that depended on them. Recompute the frontier and ask the next round. A question whose answer depends on another question still open in this round belongs to a _later_ round, not this one.

Finding _facts_ is your job, never the user's. When a frontier question needs a fact from the environment (filesystem, tools, etc.), dispatch a sub-agent to find it; don't ask the user for anything you could look up yourself. Don't block on it: a running exploration is an unsettled prerequisite, so only the questions downstream of it wait for the sub-agent to report; ask the rest of the frontier now. The _decisions_ are the user's: put each to them and wait.

The session is done when the frontier is empty: every branch of the design tree visited, nothing left silently assumed. Do not act on it until the user confirms you have reached a shared understanding.
