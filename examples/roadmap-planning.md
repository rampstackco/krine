# Roadmap planning: how to use it

The roadmap workflow takes a strategy you have set and a backlog of candidate work, and produces a sequenced quarter plan. It does the convergent work of ranking, mapping dependencies, and fitting the plan to capacity, and stops at the parts that are yours: the strategy itself, the size estimates, and the decision to commit.

## The prompt

```
Strategy (3 to 5 outcome-shaped themes):
- [theme: the outcome you want, e.g. reduce onboarding drop-off]
- [theme]
- [theme]

Backlog (each item):
- [name] | theme: [which theme] | type: [feature / infra / exploration] | reach: [number] | impact: [low/medium/high] | confidence: [low/medium/high] | size: [S/M/L/XL] | depends on: [other items]

Capacity:
- Team: [roles, e.g. 2 engineers, 1 designer]
- Horizon: [one quarter / two quarters]
- Time off: [leave, on-call, holidays to subtract]
```

## What it returns

Initiatives ranked within each theme, a dependency-respecting sequence, a capacity model showing what fits, and a "Not now" list with a reason for each cut. It also runs a self-audit and flags the planning failures it can detect.

## Where it stops

It does not set the strategy. If no themes are given, it returns no plan and asks for them, because a roadmap without strategy is just a queue.

Size stays your input. It never guesses how big an initiative is, and an unsized item is flagged and left unplaced rather than estimated.

It surfaces the plan rather than committing it. The sequence is a recommendation; the call to commit, and any change for a strategic window, is yours.

## Example

Input (excerpt):

```
Strategy:
- Reduce onboarding drop-off
- Lift activation

Backlog:
- Onboarding checklist | theme: reduce drop-off | type: feature | reach: 60 | impact: high | confidence: medium | size: M | depends on: none
- Guided first project | theme: lift activation | type: feature | reach: 50 | impact: medium | confidence: medium | size: L | depends on: onboarding checklist
- Usage analytics rebuild | theme: lift activation | type: infra | reach: 40 | impact: medium | confidence: low | size: XL | depends on: none

Capacity: 2 engineers, 1 designer, one quarter, 3 weeks off
```

What comes back (excerpt):

> **Reduce onboarding drop-off:** Onboarding checklist ranked first.
> **Lift activation:** Guided first project ranked above the usage analytics rebuild.
>
> **Sequence:** Onboarding checklist, then Guided first project, which depends on the checklist.
> **Not now:** Usage analytics rebuild, below the capacity line this quarter.
>
> **Flags:** the analytics rebuild is typed infra, where RICE is a weak lens; consider a different prioritization for it. Committed work is slightly over available capacity; trim or extend.
>
> **Effort and commit:** sizes are your inputs; the plan is a recommendation, not a commitment.

## When the strategy is missing

Hand it the same backlog with no themes and it returns no plan. It reports that the strategy is missing and asks for three to five outcome-shaped themes first. A roadmap built on no strategy is a prioritized list pretending to be a plan, so it stops instead.
