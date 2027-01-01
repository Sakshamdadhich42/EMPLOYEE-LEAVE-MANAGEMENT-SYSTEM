# Bug Log

| ID | Severity | Module | Description | Status | Fix |
|---|---|---|---|---|---|
| BUG-001 | Medium | Auth routing | Logged-in users could open `/login` and `/register` | Fixed | Added `GuestRoute` to redirect users to their role dashboard |
| BUG-002 | High | Auth state | Malformed stored user JSON could crash app startup | Fixed | `readStoredSession` safely parses stored data and clears an invalid session |
| BUG-003 | Medium | Auth session | Expired sessions redirected to login without an explanation | Fixed | Unauthorized responses set a one-time session flag shown on the login page |
| BUG-004 | Low | Lint | Lint check could not run because the client has no `lint` script | Open | Add/configure a linter, then record and resolve its warnings |
| BUG-005 | Low | Validation | Name, department, and designation have no maximum length | Open | Add limits in the User model and validator |
| BUG-006 | Low | Dashboard | Employee dashboard fetches all leaves, which may be slow for large datasets | Open | Consider a backend count API |

## Test findings

| ID | Severity | Steps | Expected | Actual | Status |
|---|---|---|---|---|---|
| — | — | No additional bugs were observed in the checks recorded in [test-report.md](./test-report.md). | — | — | — |
