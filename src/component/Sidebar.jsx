import { Link, useLocation } from "react-router-dom";
import { Layers, UserPlus, LogOut, Building2, Compass } from "lucide-react";

const Sidebar = () => {
  const location = useLocation();

  const userStr = localStorage.getItem("user");
  let role = null;
  if (userStr && userStr !== "undefined") {
    try {
      const parsed = JSON.parse(userStr);
      if (typeof parsed === "object" && parsed !== null) {
        role = parsed.role;
      } else {
        role = parsed;
      }
    } catch {
      role = userStr;
    }
  }

  const allMenuItems = [
    { name: "Tenants", path: "/tenant-table", icon: Building2 },
    { name: "Plans", path: "/plan-table", icon: Layers },
    { name: "Staff", path: "/Staff", icon: UserPlus },
    { name: "Leads", path: "/leads", icon: Compass },
  ];

  const menuItems = allMenuItems.filter((item) => {
    if (role === "super_admin") {
      return item.path === "/tenant-table" || item.path === "/plan-table";
    } else if (role === "admin" || role === "staff") {
      return item.path === "/Staff" || item.path === "/leads";
    }
    return false;
  });

  const handleSignOut = () => {
    document.cookie =
      "accessToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    document.cookie =
      "refreshToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <aside
      style={{
        width: "250px",
        height: "100vh",
        position: "fixed",
        top: 0,
        left: 0,
        backgroundColor: "#ffffff",
        borderRight: "1px solid #e5e7eb",
        display: "flex",
        flexDirection: "column",
        padding: "20px 16px",
        boxSizing: "border-box",
        zIndex: 100,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "8px 10px 20px",
          borderBottom: "1px solid #e5e7eb",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "8px",
            backgroundColor: "#eff6ff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Compass size={20} color="#2563eb" />
        </div>
        <span
          style={{
            fontSize: "16px",
            fontWeight: 700,
            color: "#111827",
          }}
        >
          AdminPanel
        </span>
      </div>

      <nav
        style={{
          flex: 1,
        }}
      >
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}
        >
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    textDecoration: "none",
                    fontSize: "14px",
                    position: "relative",
                    backgroundColor: "transparent",
                  }}
                >
                  <Icon
                    size={18}
                    style={{ color: isActive ? "#2563eb" : "#6b7280" }}
                  />
                  <span
                    style={{
                      color: isActive ? "#2563eb" : "#374151",
                      fontWeight: isActive ? 600 : 500,
                    }}
                  >
                    {item.name}
                  </span>
                  {isActive && (
                    <div
                      style={{
                        position: "absolute",
                        right: 0,
                        top: "6px",
                        bottom: "6px",
                        width: "3px",
                        borderRadius: "2px",
                        backgroundColor: "#2563eb",
                      }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div
        style={{
          marginTop: "auto",
          paddingTop: "16px",
          borderTop: "1px solid #e5e7eb",
        }}
      >
        <Link
          to="/login"
          onClick={handleSignOut}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 12px",
            borderRadius: "8px",
            color: "#dc2626",
            textDecoration: "none",
            fontSize: "14px",
            fontWeight: 600,
            backgroundColor: "#fef2f2",
          }}
        >
          <LogOut size={16} />
          <span>Sign Out</span>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
