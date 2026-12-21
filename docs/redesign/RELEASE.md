# Rainforce 2.1.6.3 - Release notes

This is the repository's single current release note. It is replaced when a
new Rainforce version is published; older release notes remain in Git history
and published GitHub releases.

## Highlights

- Simplifies Mission Control around the next fixed scheduled task and its
  block-completion flow.
- Keeps the campaign calendar, targets, daily workload, sequence, quotas, and
  checkpoint positions fixed. Missed work is marked without shifting later
  work or creating catch-up scheduling.
- Protects the canonical sequence from out-of-order task completion, missed
  checkpoint preemption, stale queued snapshots, backup imports, and content
  pack upgrades while preserving learner progress.
- Adds original SAT Reading and Writing practice and skill-specific IELTS
  practice-resource links.

## Validation and data safety

The acceptance suite covers fixed-sequence behavior, progression evidence,
backup import, migrations, privacy boundaries, and regressions. CI also checks
content and route consistency and verifies that steady-state startup performs
no writes. The application remains local-first; learner data stays in the
local SQLite database.
