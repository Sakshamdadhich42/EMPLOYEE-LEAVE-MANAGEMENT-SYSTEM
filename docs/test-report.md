# Test Report: Employee Leave Management System

Tester: Automated local checks
Date: 2027-01-01
Environment: Windows, Node.js v22.17.1, local MongoDB Community, integrated browser (browser version unavailable)

Status legend: PASS, FAIL, BLOCKED, NOT RUN (not exercised during this test pass).

| ID | Module | Test | Expected | Status | Bug ref |
|---|---|---|---|---|---|
| TC-01 | Auth | Valid registration | 201, role employee | PASS | |
| TC-02 | Auth | Duplicate email register | 409 | PASS | |
| TC-03 | Auth | Invalid register fields | 400, all errors | NOT RUN | |
| TC-04 | Auth | Register with role admin in body | Role employee | NOT RUN | |
| TC-05 | Auth | Valid login | 200, token and user | PASS | |
| TC-06 | Auth | Wrong password login | 401 generic message | NOT RUN | |
| TC-07 | Auth | Empty login body | 400 | NOT RUN | |
| TC-08 | Auth | Password in any response | Must not appear | NOT RUN | |
| TC-09 | UI | Logged-in employee opens `/login` | Redirect to `/employee/dashboard` | PASS | BUG-001 |
| TC-10 | UI | Logged-in admin opens `/register` | Redirect to `/admin/dashboard` | PASS | BUG-001 |
| TC-11 | UI | Corrupt localStorage user with `abc`, refresh | No crash; login page opens | PASS | BUG-002 |
| TC-12 | UI | Expire token, then perform an action | Login page with session-expired message | PASS | BUG-003 |
| TC-13 | RBAC | No token requests `/api/employee/profile` | 401 | NOT RUN | |
| TC-14 | RBAC | Employee token requests `/api/admin/dashboard` | 403 | NOT RUN | |
| TC-15 | RBAC | Admin token requests `/api/employee/profile` | 403 | NOT RUN | |
| TC-16 | RBAC | Tampered token | 401 | NOT RUN | |
| TC-17 | RBAC | `Bearer` header without token | 401 | NOT RUN | |
| TC-18 | UI | Employee opens `/admin/leaves` | Redirect to `/login` | NOT RUN | |
| TC-19 | Leave | Valid same-day and three-day requests | `totalDays` 1 and 3 | NOT RUN | |
| TC-20 | Leave | Past start date | 400 | NOT RUN | |
| TC-21 | Leave | End date before start date | 400 | NOT RUN | |
| TC-22 | Leave | Leave type `vacation` | 400 | NOT RUN | |
| TC-23 | Leave | Date `2027-02-30` | 400 | NOT RUN | |
| TC-24 | Leave | Reason has 9 characters | 400 | NOT RUN | |
| TC-25 | Leave | Overlap with pending leave | 409 | NOT RUN | |
| TC-26 | Leave | New range shares existing end date | 409 | NOT RUN | |
| TC-27 | Leave | New range starts after existing end date | 201 | NOT RUN | |
| TC-28 | Leave | Client submits `totalDays: 100` | Server-calculated value | NOT RUN | |
| TC-29 | History | `/my` returns only the user's leaves | No other employee's leaves | NOT RUN | |
| TC-30 | History | `status=bogus` | 400 | NOT RUN | |
| TC-31 | Cancel | Cancel own pending leave | 200 | NOT RUN | |
| TC-32 | Cancel | Cancel approved leave | 400 | NOT RUN | |
| TC-33 | Cancel | Cancel another employee's leave | 404 | NOT RUN | |
| TC-34 | Admin | Dashboard counts compared with MongoDB | Match | NOT RUN | |
| TC-35 | Admin | Case-insensitive and regex-safe search (`a.*`) | No crash | NOT RUN | |
| TC-36 | Admin | Date range filter | Correct results | NOT RUN | |
| TC-37 | Review | Approve pending leave | 200, `reviewedBy` set | PASS | |
| TC-38 | Review | Reject with missing, 4-character, or 301-character comment | Each returns 400 | NOT RUN | |
| TC-39 | Review | Approve the same leave twice | Second request returns 400 | NOT RUN | |
| TC-40 | Admin | Request employee details for admin ID | 404 | NOT RUN | |
| TC-41 | UI | Navbar and tables at 375px width | Navbar wraps; table scrolls | NOT RUN | |
| TC-42 | UI | Logout | Token and user removed from localStorage | PASS | |
| TC-43 | Build | `npm run build` and `npm run lint` | Build passes; lint warnings recorded | PASS (build); BLOCKED (lint script missing) | BUG-004 |

## Additional checks

| ID | Test | Expected | Actual | Status |
|---|---|---|---|---|
| E1 | Malformed JSON on login | 400, `Invalid JSON in request body` | 400 with expected message | PASS |
| E2 | Empty-body approve PATCH | 200 or 400, not 500 | 200 | PASS |
| E3 | Duplicate email registration | 409 | 409 | PASS |
| E4 | UI action while backend is stopped | Red connection error message | Expected Hindi message displayed | PASS |
| E5 | Leave History after 35 seconds with 30-second JWT | Redirect to `/login`, no crash | Redirected to `/login` | PASS |
| E6 | Employee token after DB role changes to admin | Employee route returns 403; restore role | 403; Amit restored to employee | PASS |
| CL-01 | Client unit tests | All tests pass | 10/10 passed | PASS |
| SV-01 | Server startup | `npm run dev` | MongoDB connected and server listening | PASS |
