# Changelog

What changed and when, newest first. This project does not have numbered releases, so the entries are grouped by month.

## 2026-12

- An approver sent as something other than text, such as `{}`, was turned into the name "[object Object]" and the approval went through. It is now refused.
- An approval request whose body was not JSON got a 500 "Unexpected error". It is now a 400 that says the body must be JSON.
- The scan was handed out as the stored object, so code could mark a cohort approved without going through the approval check or the audit log. It is now handed out as a copy.
- The audit log was handed out as a new list, but each event in it was the stored one, so code that changed an event changed the record. Every event is now a copy.
- Next.js updated to 16.5.0, and other packages within their current ranges.

## 2026-11

- Next.js updated to 16.4.6. Lint-tool advisories cleared with a pinned `minimatch`.

## 2026-10

- Fixed a critical Next.js image-generation vulnerability (16.3.5 to 16.3.8). The lockfile needed two Linux-only entries added by hand so the build works on the CI machine.
- Declared the Node version the tests run on. Zod updated to a patched version.

## 2026-09

- The README opens with one real finding and a screenshot of the approval gate refusing the agent.
- The lockfile now includes the Linux-only entries, and CI installs from it exactly.
- Lint errors fixed and lint added to the build gate. Tests pin the engine's claims and the approval gate.

## 2026-07

- First version: a regulatory-change remediation helper (DORA demo) where the agent maps, groups and drafts, and a person approves every group.
