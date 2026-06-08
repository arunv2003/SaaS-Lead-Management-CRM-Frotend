import { Route, Routes, Navigate } from 'react-router-dom'
import Login           from './pages/loginpage'
import Register        from './pages/Register'
import TenantTable     from './component/TenantTable'
import PlanTable       from './component/plansTable'
import StaffForm       from './pages/staffform'
import DashboardLayout from './component/DashboardLayout'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import StaffTable from './component/staffTable'
import LeadTable from './component/LeadTable'
import SignupPage from './pages/signUppage'

const getRoleFromStorage = () => {
  const userStr = localStorage.getItem("user");
  if (!userStr || userStr === "undefined") return null;
  try {
    const parsed = JSON.parse(userStr);
    if (typeof parsed === "object" && parsed !== null) {
      return parsed.role;
    }
    return parsed;
  } catch {
    return userStr;
  }
};

const getToken = () => {
  const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
  };
  return getCookie('accessToken');
};

const ProtectedRoute = ({ children }) => {
  const token = getToken();

  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const GuestRoute = ({ children }) => {
  const token = getToken();

  if (token) {
    const role = getRoleFromStorage();
    if (role === "super_admin") {
      return <Navigate to="/tenant-table" replace />;
    } else {
      return <Navigate to="/Staff" replace />;
    }
  }
  return children;
};

const DefaultRedirect = () => {
  const token = getToken();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  const role = getRoleFromStorage();
  
  if (role === "super_admin") {
    return <Navigate to="/tenant-table" replace />;
  } else {
    return <Navigate to="/Staff" replace />;
  }
};

function App() {
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path="/login"    element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
        <Route path="/signup" element={<GuestRoute><SignupPage /></GuestRoute>} />

        <Route
          path="/tenant-table"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <TenantTable />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/plan-table"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <PlanTable />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/Staff"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <StaffTable />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/leads"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <LeadTable />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<DefaultRedirect />} />
      </Routes>
    </>
  )
}

export default App
