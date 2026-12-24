# Employee Leave Management System - Day 1 Plan
Author: 
Date: Day 1

## Screens plan

| Module | Screen | Route | Access |
|---|---|---|---|
| Public | Login | `/login` | Public; role is determined by the backend after login |
| Public | Register (employee only) | `/register` | Public; creates employee accounts only |
| Employee | Dashboard | `/employee/dashboard` | Employee |
| Employee | Profile | `/employee/profile` | Employee |
| Employee | Apply Leave | `/employee/apply-leave` | Employee |
| Employee | Leave History (status and cancel button) | `/employee/leaves` | Employee |
| Admin | Dashboard (counts) | `/admin/dashboard` | Admin |
| Admin | All Leave Requests (search, filter, approve/reject) | `/admin/leaves` | Admin |
| Admin | Employee Details | `/admin/employees/:id` | Admin |

### Authentication decision

Admin and employee sign in through the same `/login` page. The backend determines the role. Admin accounts cannot be created through public registration; an admin will be created by a seed script on Day 4.

## Database collections

### `users`

| Field | Type | Notes |
|---|---|---|
| `name` | String | Required |
| `email` | String | Required, unique, lowercase |
| `password` | String | Required; bcrypt hash only, never plain text |
| `role` | String | `employee` or `admin`; defaults to `employee` |
| `department` | String | Required |
| `designation` | String | Optional |
| `createdAt` / `updatedAt` | Date | Mongoose timestamps |

### `leaverequests`

| Field | Type | Notes |
|---|---|---|
| `employee` | ObjectId (ref `User`) | Employee who submitted the request |
| `leaveType` | String | `casual`, `sick`, or `earned` |
| `startDate` | Date | Required |
| `endDate` | Date | Required; on or after `startDate` |
| `totalDays` | Number | Calculated and saved |
| `reason` | String | Required |
| `status` | String | `pending`, `approved`, `rejected`, or `cancelled` |
| `adminComment` | String | Rejection reason/comment |
| `reviewedBy` | ObjectId (ref `User`) | Admin who reviewed the request |
| `reviewedAt` | Date | Review time |
| `createdAt` / `updatedAt` | Date | Mongoose timestamps |

### Relationship

One `User` can have many `LeaveRequest` documents (one-to-many). Mongoose links each request to its user through the `employee` field.

## API endpoints plan

### Authentication (public and logged-in users)

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/auth/register` | Employee registration |
| `POST` | `/api/auth/login` | Login and return a JWT |
| `GET` | `/api/auth/me` | Get the logged-in user's details |

### Employee-only (`role: employee`)

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/employee/profile` | Get profile details |
| `POST` | `/api/leaves` | Apply for leave |
| `GET` | `/api/leaves/my?status=` | Get leave history, optionally filtered by status |
| `PATCH` | `/api/leaves/:id/cancel` | Cancel a pending leave request only |

### Admin-only (`role: admin`)

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/admin/dashboard` | Get pending, approved, and rejected counts |
| `GET` | `/api/admin/leaves?status=&leaveType=&search=` | List all requests with search and filters |
| `PATCH` | `/api/admin/leaves/:id/approve` | Approve a leave request |
| `PATCH` | `/api/admin/leaves/:id/reject` | Reject a leave request; `comment` is required |
| `GET` | `/api/admin/employees/:id` | Get employee details |

### Security rule

An employee token attempting to call `/api/admin/*` must receive `403 Forbidden`. This role-based authorization will be implemented on Day 5.

## Day 1 verification checklist

- Confirm the plan covers the Employee requirements (11 points), Admin requirements (8 points), and Security requirements (6 points).
- Confirm `docs/day1-plan.md` is visible in the GitHub repository after the repository is created and pushed.
- Expected repository files include `.gitignore`, `docs/day1-plan.md`, and `README.md` if one has been created. The full README is planned for Day 14.
