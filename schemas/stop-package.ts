// Krine stop package: the shape of the engine's public artifacts, for
// building against its outputs.
//
// A persisted stop package is a markdown document. These types describe its
// structure: the sections it carries, in order, and the footer block. Every
// field here is present in the published example in examples/.

/**
 * The readiness gate's result for the run, as printed in the header and the
 * footer. The published run shows "passed"; a run that does not clear the
 * gate declines to start instead of producing a plan.
 */
export type GateStatus = string;

/**
 * One check from the self-audit: a named failure pattern, whether it
 * passed or flagged, and the reason in plain language.
 */
export interface SelfAuditCheck {
  /** The check's name, e.g. "capacity_not_fantasy". */
  name: string;
  result: "pass" | "flag";
  reason: string;
}

/**
 * One field the engine leaves to the human, with its status and the note
 * explaining why the call is the human's.
 */
export interface HumanOwnedField {
  /** E.g. "Strategic windows" or "Commit". */
  name: string;
  /** E.g. "ok" or "surfaced_for_human". */
  status: string;
  note: string;
}

/**
 * The document's sections, in the order they appear.
 */
export interface StopPackageSections {
  /**
   * 1. State: the horizon, the themes with their outcome sentences, the
   * convergent steps that ran, and the capacity line.
   */
  state: string;
  /**
   * 2. Trigger: the step that stopped the run, the seam that forced the
   * stop, and the rationale.
   */
  trigger: {
    triggering_step: string;
    seam: string;
    rationale: string;
  };
  /**
   * 3. Proposed plan: initiatives ranked within each theme, the sequence,
   * the capacity model, and the Not-now list with a reason for each cut.
   */
  proposed_plan: string;
  /** 4. Self-audit result: the failure-pattern checks and their results. */
  self_audit: SelfAuditCheck[];
  /** 5. Fields still owned by the human. */
  human_owned_fields: HumanOwnedField[];
  /**
   * 6. Recommendation and decision needed: the kind of result, e.g.
   * "proposed_plan", and the decision the human owns.
   */
  recommendation: {
    kind: string;
    decision_needed: string;
  };
}

/**
 * The footer block that closes every persisted stop package.
 */
export interface StopPackageFooter {
  gate_status: GateStatus;
  /** The run's stop rate, 0 to 1, e.g. 0.75. */
  stop_rate: number;
  project_id: string;
  roadmap_id: string;
  run_id: string;
}

/**
 * A complete persisted stop package.
 */
export interface StopPackage {
  /** Printed in the header and repeated in the footer. */
  gate_status: GateStatus;
  sections: StopPackageSections;
  footer: StopPackageFooter;
}
