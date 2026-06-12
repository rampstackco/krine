# Roadmap stop package

**Gate status:** `passed`

## 1. State
**Horizon:** one_quarter

**Themes:**
- Tighten the feature-definition loop: A feature-definition run reaches a committed spec on the first pass, without an avoidable round trip.
- Make the engine measurable: Every run's source and outcome can be segmented and read, so the engine's own impact is visible.
- Extend the engine into execution: The engine carries a decided plan into execution artifacts, not just specs and roadmaps.

**Convergent steps that ran:**
- Catalog the backlog and attach each item to its theme
- Rank initiatives within each theme on the supplied RICE inputs
- Build the dependency map and detect cycles and unmet dependencies
- Model available capacity from the team and the subtractions
- Place ranked, dependency-respected initiatives into periods
- Build the Not-now list with a mechanical reason for each cut

**Capacity:** 27.0 committed of 26.9 available person-weeks (over capacity: true).

## 2. Trigger
- **Triggering step:** `commit_plan`
- **Seam:** irreversibility override
- **Rationale:** Stopped because this decision is hard to reverse. Irreversibility alone forces the divergent classification and the stop, before any other signal is weighed.

## 3. Proposed plan
**Initiatives, ranked within each theme**

- _Tighten the feature-definition loop_
  - Start-check pre-run readiness check: RICE score 128.0 (reach 80, impact: high (2.0), confidence: high (0.8)), size S
  - Research-synthesis workflow: RICE score 8.0 (reach 40, impact: medium (1.0), confidence: low (0.2)), size L (RICE lens flagged: weak fit)
- _Make the engine measurable_
  - Source and medium segmentation: RICE score 48.0 (reach 60, impact: medium (1.0), confidence: high (0.8)), size M
- _Extend the engine into execution_
  - The execution layer: RICE score 90.0 (reach 90, impact: high (2.0), confidence: medium (0.5)), size XL
  - Creative-brief selector: RICE score 7.5 (reach 30, impact: low (0.5), confidence: medium (0.5)), size M

**Sequence (Doing)**

- Month 1: Start-check pre-run readiness check
- Month 2: The execution layer
- Month 3: Source and medium segmentation

**Capacity model**

- Available: 26.9 person-weeks
- Committed: 27.0 person-weeks
- Over capacity: **true**

**Not now**

- Research-synthesis workflow: Below the capacity line. Capacity was committed to higher-ranked initiatives.
- Creative-brief selector: Below the capacity line. Capacity was committed to higher-ranked initiatives.

## 4. Self-audit result
2 failure-pattern check(s) flagged.

- `themes_outcome_shaped`: **pass** - Every theme has an outcome sentence and a defensible name.
- `strategy_present_strong`: **pass** - The strategy reads as a set of outcomes, not a feature list.
- `capacity_not_fantasy`: **flag** - The plan commits 27.0 person-weeks against 26.9 available. It needs more than the team has; cut scope.
- `not_now_present`: **pass** - Not-now list has 2 item(s).
- `dependencies_satisfiable`: **pass** - No unmet or cyclic dependencies among the planned initiatives.
- `horizon_not_overcommitted`: **pass** - No specific commitments placed beyond the near horizon.
- `rice_lens_fit`: **flag** - RICE is a weak lens for these infra or exploration initiatives: research-synthesis. Score them with a different lens before committing.
- `sizes_present`: **pass** - Every backlog item carries a size estimate.

## 5. Fields still owned by the human
- **Per-initiative size:** every initiative is sized.
  - The engine never guesses an initiative size. An unsized initiative is unplaceable until a human supplies S, M, L, or XL. Size is a human estimate; the engine never infers it.
- **Strategy review** (`ok`): The self-audit did not flag the strategy.
- **Strategic windows** (`surfaced_for_human`): Season, conference, and competitive timing are strategic windows the engine does not apply. Confirm or override the sequence against them.
- **Commit** (`surfaced_for_human`): Committing the plan, and attaching dates to it, is a human call. The engine recommends; it does not commit.

## 6. Recommendation and decision needed
**This is a recommendation. The decision is yours.**

- **Kind:** `proposed_plan`

The engine produced a roadmap: initiatives ranked within each theme, a dependency-respecting sequence, a capacity model, and a Not-now list. This is a recommendation. Committing the plan is the human's decision.

**Decision needed:** Commit this sequence as the plan, or adjust capacity or scope first and then commit. The engine has produced a recommended roadmap; committing it, with dates, is a human call. Supply any missing size estimates and confirm the strategic windows before you commit.


---

gate_status: passed
stop_rate: 0.75
project_id: a6cbcaaf-f7ca-442f-a3dd-0c4a1586df09
roadmap_id: 6eb21f82-0d3c-447a-8113-4effa037f950
run_id: 188961a7-5b15-4540-ac10-91fe0256045b
