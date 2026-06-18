# Krine

**An AI product manager that knows where to stop.** Built by [RampStack](https://rampstack.co).

Krine is an AI product manager built by RampStack. It does the convergent product work, research, specs, roadmaps, and experiment analysis, on its own, and stops at the decisions that need human judgment, surfacing them as clear choices rather than making them. It is built on RampStack's open bimodal framework.

The operated product lives at [rampstack.co/krine](https://rampstack.co/krine). This repository documents the framework Krine runs on and shows worked examples of how it behaves.

---

## The idea

Most attempts at an autonomous AI product manager fail the same way. They push the agent to decide everything, so it produces confident output exactly where confidence is not warranted: a clean spec, and in the same breath a positioning call it had no business making alone.

Krine treats product work as two different kinds of task and refuses to blur them.

Convergent work has a knowable-correct answer and a known process to reach it. Writing a spec from a decided feature. Computing a sample size. Ranking a backlog against stated inputs. Two competent practitioners given the same inputs produce substantially the same output. Krine runs this work.

Divergent work has no knowable-correct answer, only judgment, taste, and stakes. Which positioning to pursue. Whether a creative direction lands. Whether to ship or kill. Two competent practitioners reasonably disagree. Krine stops here and hands the decision back, already researched and framed as a clear choice.

The skill is knowing which is which, and stopping at the second kind instead of faking it. That restraint is the point. An agent earns trust by being honest about its boundary, and the boundary is where the product work meets the decisions only a person should own.

The full framework, including the classifier, the overrides that force a stop, the prioritization gates, and the data-or-silence rule, is written up in the whitepaper: [rampstack.co/whitepaper](https://rampstack.co/whitepaper).

---

## What Krine does

Five surfaces of product work, each with the point where it stops.

**Conversion testing.** Reads a funnel, generates ranked, evidence-grounded test ideas, and stops at which hypothesis to run. When the data is too thin to support a trustworthy test, it declines to recommend one and says why, rather than dressing up noise as a result.

**Feature definition.** Turns a decided feature into a complete spec: proposal, user stories, acceptance criteria, out-of-scope, dependencies. It does not guess effort, and it will not write a spec around a missing answer; if the inputs that justify the feature are absent, it stops and asks for them.

**Roadmap planning.** Takes a set strategy and a backlog, ranks within each theme, maps dependencies, fits the plan to capacity, and produces a sequenced plan with an explicit Not-now list. It does not set the strategy, and it surfaces the plan as a recommendation rather than committing it.

**Readiness check.** Before any run, it confirms there is a defined surface, a set goal, and enough data to produce a meaningful result. When something is missing, it declines to start and names the condition that would clear it.

**Experiment evaluation.** Defines an experiment and stops so a human deploys it, then evaluates the measured result and stops so a human ships or kills it. It never calls a winner before the result is statistically significant. A large lift on a small sample is reported as still accruing, never as a win.

The through-line: Krine does the work, and the honest stop is where it hands you the decision.

---

## What this repository is

This repository is the documentation for the Krine framework and a set of worked examples. It is not the engine itself; the engine is operated by RampStack and runs the product at [rampstack.co/krine](https://rampstack.co/krine).

What you will find here:

- The framework, documented. The convergent and divergent distinction, the classifier that decides which is which, and the stops that protect the decisions a person should own.
- Worked examples. White-labeled, copyable prompts showing how to use each capability, what it returns, and where it stops. See [`examples/`](examples/).

What you will not find here: the operated engine's internals. The framework is open and documented; the running system is the product.

---

## Worked examples

Each example is a template you can read and adapt: the prompt, what comes back, and the honest stop.

- [Feature definition](examples/feature-definition.md)
- [Conversion testing](examples/conversion-testing.md)
- [Roadmap planning](examples/roadmap-planning.md)

Every example pairs a successful run with the case where the workflow declines, because the decline is the part that is hard to find anywhere else.

---

## Getting started

1. Read the framework above: the convergent and divergent split, and the stops that hand each decision back. The full version is in the [whitepaper](https://rampstack.co/whitepaper).
2. Pick the worked example that matches your task from [`examples/`](examples/). Each one is a copyable prompt with what comes back and where it stops.
3. Copy the prompt and run it, either against the operated product at [rampstack.co/krine](https://rampstack.co/krine) or against the [claude-skills](https://github.com/rampstackco/claude-skills) catalog in your own Claude session.
4. Read what comes back and act on the honest stop: the decision Krine surfaces is yours to make.

---

## Quick examples

A curated entry point into [`examples/`](examples/). Open the one that matches your task first.

- [Feature definition](examples/feature-definition.md) - turn a decided feature into a complete spec, and see where it stops for the inputs, the effort estimate, and the priority call that are yours.
- [Conversion testing](examples/conversion-testing.md) - ranked, evidence-grounded test ideas from a funnel, including the decline when the data is too thin to test.
- [Roadmap planning](examples/roadmap-planning.md) - a sequenced quarter plan with a Not-now list, stopping at the strategy and the commit.

Krine is one of three engines RampStack runs against the same catalog: Krine decides, [Tholo](https://github.com/rampstackco/tholo) builds, [Basano](https://github.com/rampstackco/basano) proves.

---

## Using the outputs

Building against a Krine run? The stop package shape is documented in [`schemas/stop-package.ts`](schemas/stop-package.ts) as annotated types, carrying only what the published artifact already shows.

---

## Artifacts and schemas

- [`examples/`](examples/) also holds a real persisted run: the [stop package](examples/krine-engine-app-roadmapping-demo-krine-self-roadmap-2026-06-12T20-34-42-747Z.stop-package.md) from the engine roadmapping its own backlog, captured verbatim. The plan, the self-audit flags, and the stop are the engine's own.
- [`schemas/`](schemas/) holds the structure of the public stop package as annotated types, for building against the engine's outputs. The types carry only what the published artifact already shows.

---

## About

Krine is built by [RampStack](https://rampstack.co), which also maintains the public [claude-skills](https://github.com/rampstackco/claude-skills) catalog. The thinking behind Krine is published openly in the [bimodal product manager whitepaper](https://rampstack.co/whitepaper).

- Product: [rampstack.co/krine](https://rampstack.co/krine)
- Whitepaper: [rampstack.co/whitepaper](https://rampstack.co/whitepaper)
- RampStack: [rampstack.co](https://rampstack.co)

---

## The name

Krine is the name of RampStack's AI product manager, in active use since 2026. The name and its associated branding are used in commerce by RampStack. This documentation, dated and public, is part of that record.
