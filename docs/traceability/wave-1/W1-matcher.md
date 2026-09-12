# W1-matcher — MATCH rows (Wave 1)

Sub-agent scope: §7.2 matcher. Reads: this doc + Spec v3 §1 (pricing/taxonomy), §3.1, §4, §5, §7.2. Column legend in [00-index.md](../00-index.md). Rulings in [99-assumptions.md](../99-assumptions.md). Baseline evidence in 00-index §6.

| Action ID | Action Description | Spec Requirement | Stakeholder | Dependencies | Milestone | Compliance | Status | Verification |
|---|---|---|---|---|---|---|---|---|
| MATCH-001 | Remove budget field from client intake entirely | §7.2; §4; §5 B8 | Matcher agent | None | Wave 1 | B8; G2 | Not Started | Zero budget references in matcher/intake surfaces; G2 passes |
| MATCH-002 | Remove motivation/occasion probing from intake | §7.2; §4 | Matcher agent | MATCH-001 | Wave 1 | B8 | Not Started | No intake prompt asks motivation or occasion framing |
| MATCH-003 | Replace event-level womenOnly boolean with portion-level womenOnlyDesired | §7.2; §3.1 | Matcher agent | None | Wave 1 | G4-supporting; B8-adjacent | Not Started | Form-level boolean gone (baseline Match.tsx:119); portions carry the flag |
| MATCH-004 | Remove secondShooter/crew-composition intake | §7.2; §4 | Matcher agent | None | Wave 1 | B8 | Not Started | Zero crew-composition fields in matcher + whatsapp payload |
| MATCH-005 | Stage 1 = city + dates + event type only | §7.2; §4 two-stage | Matcher agent | MATCH-001…004 | Wave 1 | B8 | Not Started | Stage-1 payload contains exactly three concern groups |
| MATCH-006 | Stage 2 opens only on the 4 EI triggers listed in §4 | §7.2; §4 | Matcher agent | MATCH-005 | Wave 1 | B8 | Not Started | Each trigger maps to a §4 trigger id; no other Stage-2 entry |
| MATCH-007 | City floor filter hook on the cityFloors.ts contract path | §7.2; §6 G5 | Matcher agent | ONB-007 | Wave 1 | G5 | Not Started | Hook loads floors from the contract path; missing file baseline resolved |
| MATCH-008 | Association-set coverage routing when own roster can't floor | §7.2; §1 association sets | Matcher agent | MATCH-007, ONB-008 | Wave 1 | G5 | Not Started | Under-floor city routes to association set; never under-fills silently |
| MATCH-009 | womenOnlyDesired propagates portions → supplier view | §7.2; §3.1 | Matcher agent | MATCH-003 | Wave 1 | G4 | Not Started | Supplier view shows per-portion flags identical to intake |
| MATCH-010 | No public tier codes (T1/T2/T3) in any matcher output | §7.2; §1 taxonomy; §5 | Matcher agent | MATCH-005 | Wave 1 | B2 | Not Started | Client-visible payloads contain no tier identifiers |
| MATCH-011 | WhatsApp deep-link payload rebuilt on day-table schema | §7.2; §3.1 | Matcher agent | MATCH-009 | Wave 1 | B8 | Not Started | Payload parses as day-table; no legacy fields (baseline: whatsapp.ts residue) |
| MATCH-012 | Kill unbacked copy: "2 hours", "full refund" unless spec-backed | §7.2; §1; §4 | Matcher agent | None | Wave 1 | G9 | Not Started | Copy audit shows no unbacked promise strings |
| MATCH-013 | T1/T2/T3 routing integrity (internal classification correct) | §7.2; §1 taxonomy | Matcher agent | MATCH-005 | Wave 1 | B2; B10 | Not Started | Test bookings classify to expected tier; tiers invisible externally |
| MATCH-014 | Booking-fee display consumes DESK-008 config slot (value post hoc, R-15) | §7.2; §1 pricing | Matcher agent | DESK-008 slot | Wave 1 | B10 | Not Started | Fee display consumes the config slot; no hardcoded fee; real % shows automatically once filled |
| MATCH-015 | Matcher regression checklist covering all §4 UX rules | §7.2; §4 | Matcher agent; Operator | MATCH-001…014 | Wave 1 | G2; G9 | Not Started | Checklist executed once; all items pass; operator sign-off |
