import Sidebar from "./Sidebar";


const DashboardLayout = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const role = user?.role;

  const getDashboardTitle = () => {
    switch (role) {
      case "super_admin":
        return "Super Admin Dashboard";
      case "admin":
        return "Admin/Tenant Dashboard";
      case "staff":
        return "Staff Dashboard";
      default:
        return "Dashboard";
    }
  };

  return (
    <div style={styles.wrapper}>
      <Sidebar />

      <main style={styles.main}>
        <div style={styles.topbar}>
          <h3 style={styles.topbarTitle}>
            {getDashboardTitle()}
          </h3>
        </div>

        <div style={styles.content}>{children}</div>
      </main>
    </div>
  );
};



const styles = {
  wrapper: {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: "#f9fafb",
  },
  main: {
    marginLeft: "250px",
    flex: 1,
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
  },
  topbar: {
    height: "56px",
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #e5e7eb",
    display: "flex",
    alignItems: "center",
    padding: "0 28px",
  },
  topbarTitle: {
    fontSize: "16px",
    fontWeight: 600,
    color: "#111827",
    margin: 0,
  },
  content: {
    flex: 1,
    padding: "28px",
    overflowY: "auto",
  },
};

export default DashboardLayout;