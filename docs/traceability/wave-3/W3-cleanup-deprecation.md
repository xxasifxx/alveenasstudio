# W3-cleanup-deprecation — CLEAN rows (Wave 3)

Sub-agent scope: §7.8 deprecation cleanup. Reads: this doc + Spec v3 §2 (deprecation manifest), §5, §6 G10, §7.8. Column legend in [00-index.md](../00-index.md). Rulings in [99-assumptions.md](../99-assumptions.md). GOV-001 harvest-then-archive is binding here.

| Action ID | Action Description | Spec Requirement | Stakeholder | Dependencies | Milestone | Compliance | Status | Verification |
|---|---|---|---|---|---|---|---|---|
| CLEAN-001 | Harvest ConsultationTypes.ts to harvest log, then archive | §7.8; §2 | Cleanup agent | GOV-001 | Wave 3 | G10 | Complete | Harvest log entry precedes archive; file no longer imported |
| CLEAN-002 | Harvest toneAdapter.ts, then archive | §7.8; §2 | Cleanup agent | GOV-001 | Wave 3 | G10 | Complete | Same evidence pattern as CLEAN-001 |
| CLEAN-003 | Harvest narrativeBuilder.ts, then archive | §7.8; §2 | Cleanup agent | GOV-001 | Wave 3 | G10 | Complete | Same evidence pattern as CLEAN-001 |
| CLEAN-004 | Archive the 9 orphaned components (enumerate in harvest log first) | §7.8; §2 | Cleanup agent | GOV-001, CLEAN-001…003 | Wave 3 | G10 | Complete | All 9 listed in log; /archive contains them; zero broken imports |
| CLEAN-005 | Remove supabase dependency | §7.8; §2 | Cleanup agent | CLEAN-001…004 | Wave 3 | G10 | Complete | package.json clean (baseline line 45 gone); lockfile regenerated consistent |
| CLEAN-006 | Consolidate 3 lockfiles → 1 | §7.8; §2 | Cleanup agent | CLEAN-005 | Wave 3 | G10 | Complete | Exactly one lockfile remains; installs reproducible |
| CLEAN-007 | Purge budget/secondShooter/event-level-womenOnly residue repo-wide | §7.8; §4; §5 | Cleanup agent | MATCH-001, MATCH-003, MATCH-004 | Wave 3 | B8; G2 | Complete | Repo-wide grep returns zero for the three field names |
| CLEAN-008 | Resolve never-applied pending diffs (whatsapp.ts, Match.tsx, Trust.tsx, cityFloors.ts, deskSignals.ts): apply intent or supersede | §7.8 | Cleanup agent | MATCH-011, MATCH-007, TRUST-001 | Wave 3 | G2; G5 | Complete | Each diff dispositioned in harvest log with rationale |
| CLEAN-009 | Verify /archive exists and dead code unreachable | §7.8; §6 G10 | Cleanup agent | CLEAN-001…008 | Wave 3 | G10 | Complete | Archive present; no import path reaches archived modules |
| CLEAN-010 | Deprecation report: everything harvested before deletion | §7.8; §2 | Cleanup agent; Operator | CLEAN-009 | Wave 3 | G10; R-12 | In Progress | Report lists every harvested asset; operator sign-off — report complete (`docs/deprecation-report.md`); sign-off rides GATE-010/OPS-015, HELD 2026-09-18 (pack open) |
