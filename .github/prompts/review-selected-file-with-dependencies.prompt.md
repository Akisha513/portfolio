---
name: Review Selected File With Dependencies
description: "Review the currently selected file and its dependency code, suggest all needed changes, apply fixes, and verify results"
argument-hint: "Optional focus (performance, readability, security, tests, etc.)"
agent: "agent"
---
Review the code in the currently selected file.

Also review related dependency code by following imports used by the selected file (same workspace first, then external package usage where relevant).

If the user provided an extra focus in arguments, prioritize it.

Process:
1. Build review context:
- Inspect the selected file first.
- Trace important direct dependencies and any high-impact transitive dependencies required to validate behavior.
- Prioritize code paths that influence runtime behavior, typing, errors, and data flow.

2. Perform a code review:
- Identify bugs, regressions, edge-case failures, security risks, performance issues, and maintainability concerns.
- Include concrete file references and explain impact.
- If no issues are found, explicitly say so and list residual risks/testing gaps.

3. Suggest and apply changes:
- Propose the full set of required changes.
- Implement the changes directly in the workspace.
- Keep edits minimal and avoid unrelated refactors.

4. Verify after changes:
- Run relevant checks (tests, lint, typecheck, or targeted validation) for touched code.
- Report what was run, pass/fail status, and any remaining issues.

Output format:
- Findings (ordered by severity)
- Change Plan
- Applied Changes
- Verification
- Remaining Risks / Follow-ups
