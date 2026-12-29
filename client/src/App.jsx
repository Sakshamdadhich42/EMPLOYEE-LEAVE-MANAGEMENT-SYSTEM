import { Link, Navigate, Route, Routes } from 'react-router-dom'
import EmployeeLayout from './components/EmployeeLayout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import EmployeeDashboard from './pages/employee/Dashboard.jsx'
import EmployeeProfile from './pages/employee/Profile.jsx'
import ApplyLeave from './pages/employee/ApplyLeave.jsx'
import LeaveHistory from './pages/employee/LeaveHistory.jsx'

function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f6f7fb] px-6 text-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">404 · Page not found</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">This page took a day off.</h1>
        <p className="mt-3 text-slate-500">The address may be incorrect, or the page may have moved.</p>
        <Link className="mt-7 inline-flex rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700" to="/login">
          Back to sign in
        </Link>
      </div>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/employee"
        element={
          <ProtectedRoute allowedRole="employee">
            <EmployeeLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<EmployeeDashboard />} />
        <Route path="profile" element={<EmployeeProfile />} />
        <Route path="apply-leave" element={<ApplyLeave />} />
        <Route path="leaves" element={<LeaveHistory />} />
      </Route>
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRole="admin">
            <main className="p-10 text-2xl">Admin dashboard</main>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
