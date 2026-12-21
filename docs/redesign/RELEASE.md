# Rainforce 2.1.6.3 - Release notes

This is the repository's single current release note. Update this page with the
version and curated notes for each release; older note files are removed from
the current tree while Git history and published GitHub releases are retained.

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
- The acceptance suite and CI consistency gates cover the fixed sequence,
  backup/import behavior, local-data persistence, and content integrity.

The application remains local-first; learner data stays in the local SQLite
database. Steady-state startup performs no content writes.
