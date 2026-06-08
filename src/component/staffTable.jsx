import { useEffect, useState } from "react";
import { Pencil, Trash2, X } from "lucide-react";
import StaffForm from "../pages/staffform";
import { useLazyGetStaffQuery, useDeleteTenantMutation } from "../redux/apiSlice";

const StaffTable = () => {
  const [staff, setStaff] = useState([]);

  const roleColors = {
    admin: { bg: "#fef3c7", color: "#b45309" },
    staff: { bg: "#f3f4f6", color: "#374151" },
  };

  const [getStaff] = useLazyGetStaffQuery();
  const [deleteTenant] = useDeleteTenantMutation();

  const getAllStaff = async () => {
    try {
      const result = await getStaff().unwrap();
      setStaff(result?.staffs || result?.data || []);
    } catch (e) {
      console.error(e);
    }
  };
  useEffect(() => {
    // eslint-disable-next-line
    getAllStaff();
  }, []);

  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const openCreate = () => {
    setSelectedStaff(null);
    setShowRegisterModal(true);
  };

  const openEdit = (staff) => {
    setSelectedStaff(staff);
    setShowRegisterModal(true);
  };

  const closeCreate = () => {
    setSelectedStaff(null);
    setShowRegisterModal(false);
  };

  const confirmDelete = async () => {
    await deleteTenant(deleteId);
    setDeleteId(null);
    getAllStaff();
  };

  return (
    <div
      style={{
        width: "100%",
        padding: "20px",
        backgroundColor: "#fff",
        borderRadius: "10px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "22px",
              fontWeight: "700",
              color: "#111827",
              margin: "0",
            }}
          >
            Staff Management
          </h1>
          <p
            style={{ fontSize: "13px", color: "#6b7280", margin: "4px 0 0 0" }}
          >
            {staff.length} registered staff members
          </p>
        </div>
        <button
          id="create-tenant-btn"
          onClick={openCreate}
          style={{
            padding: "10px 18px",
            backgroundColor: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "14px",
          }}
        >
          + Create Staff
        </button>
      </div>

      <div
        style={{
          overflowX: "auto",
          border: "1px solid #e5e7eb",
          borderRadius: "10px",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            backgroundColor: "#fff",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#f9fafb" }}>
              {["Name", "Email", "Phone", "Role", "Actions"].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "12px 16px",
                    textAlign: "left",
                    fontWeight: "700",
                    fontSize: "13px",
                    color: "#6b7280",
                    borderBottom: "1px solid #e5e7eb",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {staff.map((member) => {
              const rc = roleColors[member.role] || roleColors.staff;
              return (
                <tr
                  key={member._id}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#f9fafb")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#ffffff")
                  }
                  style={{
                    backgroundColor: "#ffffff",
                    transition: "background 0.15s",
                  }}
                >
                  <td
                    style={{
                      padding: "12px 16px",
                      borderBottom: "1px solid #f3f4f6",
                      verticalAlign: "middle",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "14px",
                          color: "#111827",
                          fontWeight: "600",
                        }}
                      >
                        {member.name}
                      </span>
                    </div>
                  </td>

                  <td
                    style={{
                      padding: "12px 16px",
                      borderBottom: "1px solid #f3f4f6",
                      verticalAlign: "middle",
                    }}
                  >
                    <span style={{ fontSize: "14px", color: "#6b7280" }}>
                      {member.email}
                    </span>
                  </td>
                  <td
                    style={{
                      padding: "12px 16px",
                      borderBottom: "1px solid #f3f4f6",
                      verticalAlign: "middle",
                    }}
                  >
                    <span style={{ fontSize: "14px", color: "#6b7280" }}>
                      {member.phone}
                    </span>
                  </td>

                  <td
                    style={{
                      padding: "12px 16px",
                      borderBottom: "1px solid #f3f4f6",
                      verticalAlign: "middle",
                    }}
                  >
                    <span
                      style={{
                        padding: "3px 10px",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "600",
                        textTransform: "capitalize",
                        backgroundColor: rc.bg,
                        color: rc.color,
                      }}
                    >
                      {member.role}
                    </span>
                  </td>

                  <td
                    style={{
                      padding: "12px 16px",
                      borderBottom: "1px solid #f3f4f6",
                      verticalAlign: "middle",
                    }}
                  >
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button
                        title="Edit"
                        onClick={() => openEdit(member)}
                        style={{
                          width: "30px",
                          height: "30px",
                          borderRadius: "6px",
                          border: "1px solid #d1d5db",
                          backgroundColor: "#f9fafb",
                          color: "#374151",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        title="Delete"
                        onClick={() => setDeleteId(member._id)}
                        style={{
                          width: "30px",
                          height: "30px",
                          borderRadius: "6px",
                          border: "1px solid #fecaca",
                          backgroundColor: "#fef2f2",
                          color: "#dc2626",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showRegisterModal && (
        <div
          onClick={closeCreate}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 999,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "#fff",
              borderRadius: "12px",
              padding: "28px",
              width: "100%",
              maxWidth: "480px",
              boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
            }}
          >
            <StaffForm
              key={selectedStaff ? selectedStaff._id : "new"}
              onClose={closeCreate}
              getAllStaff={getAllStaff}
              staff={selectedStaff}
            />
          </div>
        </div>
      )}
      {deleteId && (
        <div
          onClick={() => setDeleteId(null)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 999,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "#fff",
              borderRadius: "12px",
              padding: "28px",
              width: "100%",
              maxWidth: "400px",
              boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "16px",
              }}
            >
              <h2
                style={{
                  fontSize: "18px",
                  fontWeight: "700",
                  color: "#111827",
                  margin: 0,
                }}
              >
                Confirm Delete
              </h2>
              <button
                onClick={() => setDeleteId(null)}
                style={{
                  background: "#f3f4f6",
                  border: "none",
                  color: "#6b7280",
                  cursor: "pointer",
                  borderRadius: "6px",
                  width: "30px",
                  height: "30px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <X size={18} />
              </button>
            </div>
            <p
              style={{
                fontSize: "14px",
                color: "#6b7280",
                lineHeight: "1.6",
                marginBottom: "20px",
              }}
            >
              Are you sure you want to delete this staff member? This action
              cannot be undone.
            </p>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
              }}
            >
              <button
                onClick={() => setDeleteId(null)}
                style={{
                  padding: "9px 18px",
                  backgroundColor: "#f3f4f6",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  color: "#374151",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: "600",
                }}
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                style={{
                  padding: "9px 20px",
                  backgroundColor: "#dc2626",
                  border: "none",
                  borderRadius: "8px",
                  color: "#fff",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: "600",
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffTable;
