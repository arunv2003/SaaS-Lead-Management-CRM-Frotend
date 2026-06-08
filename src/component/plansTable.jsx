import { useState } from "react";
import { Plus, X, Pencil, Trash2 } from "lucide-react";
import Plans from "../pages/addplans";
import { toast } from "react-toastify";
import {
  useGetPlansQuery,
  useDeletePlanMutation,
  useUpdatePlanMutation,
  useCreatePlanMutation,
} from "../redux/apiSlice";

const PlanTable = () => {
  const { data: plansData, isLoading } = useGetPlansQuery();
  const plans = plansData?.plans || [];

  const [deletePlanMutation] = useDeletePlanMutation();
  const [updatePlanMutation] = useUpdatePlanMutation();
  const [createPlanMutation] = useCreatePlanMutation();

  const emptyForm = {
    name: "",
    leadLimit: "",
    userLimit: "",
  };
  const [showAddModal, setShowAddModal] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const openCreate = () => {
    setShowAddModal(true);
  };
  const openEdit = (p) => {
    setFormData({
      name: p.name,
      leadLimit: p.leadLimit,
      userLimit: p.userLimit,
      price: p.price,
      period: p.period,
    });
    setEditId(p._id);
    setShowModal(true);
  };
  const closeModal = () => {
    setShowModal(false);
    setFormData(emptyForm);
    setEditId(null);
  };

  const handleChange = (e) =>
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      leadLimit: Number(formData.leadLimit),
      userLimit: Number(formData.userLimit),
    };
    try {
      if (editId) {
        await updatePlanMutation({ id: editId, ...payload }).unwrap();
        toast.success("Plan updated successfully");
      } else {
        await createPlanMutation(payload).unwrap();
        toast.success("Plan created successfully");
      }
      closeModal();
    } catch (err) {
      toast.error(err?.data?.message || err?.message || "Failed to save plan");
      console.log(err);
    }
  };

  const confirmDelete = async () => {
    try {
      await deletePlanMutation(deleteId).unwrap();
    } catch (err) {
      console.log("Failed to delete plan", err);
    }
    setDeleteId(null);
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
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}
        >
          <div>
            <h1
              style={{
                color: "#111827",
                fontSize: "22px",
                fontWeight: 700,
                margin: 0,
              }}
            >
              Plan Management
            </h1>
            <p
              style={{
                color: "#6b7280",
                fontSize: "13px",
                marginTop: "3px",
              }}
            >
              {plans.length} subscription tiers
            </p>
          </div>
        </div>
        <button
          id="create-plan-btn"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "7px",
            padding: "9px 18px",
            backgroundColor: "#2563eb",
            color: "#ffffff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: 600,
          }}
          onClick={openCreate}
        >
          <Plus size={16} /> Create Plan
        </button>
      </div>

      <div
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e5e7eb",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr
              style={{
                backgroundColor: "#f9fafb",
              }}
            >
              {["Plan Name", "Lead Limit", "User Limit", "Actions"].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "12px 16px",
                    textAlign: "left",
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#6b7280",
                    textTransform: "uppercase",
                    letterSpacing: "0.8px",
                    borderBottom: "1px solid #e5e7eb",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td
                  colSpan={4}
                  style={{
                    padding: "30px",
                    textAlign: "center",
                    color: "#9ca3af",
                    fontSize: "14px",
                  }}
                >
                  Loading plans...
                </td>
              </tr>
            ) : plans.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  style={{
                    padding: "30px",
                    textAlign: "center",
                    color: "#9ca3af",
                    fontSize: "14px",
                  }}
                >
                  No plans found
                </td>
              </tr>
            ) : (
              plans.map((plan) => {
                return (
                  <tr
                    key={plan._id}
                    style={{
                      backgroundColor: "#ffffff",
                      transition: "background 0.15s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor = "#f9fafb")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor = "#ffffff")
                    }
                  >
                    <td
                      style={{
                        padding: "13px 16px",
                        fontSize: "14px",
                        color: "#111827",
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
                            padding: "3px 10px",
                            borderRadius: "20px",
                            fontSize: "12px",
                            fontWeight: 600,
                          }}
                        >
                          {plan.name}
                        </span>
                      </div>
                    </td>
                    <td
                      style={{
                        padding: "13px 16px",
                        fontSize: "14px",
                        color: "#111827",
                        borderBottom: "1px solid #f3f4f6",
                        verticalAlign: "middle",
                      }}
                    >
                      <span
                        style={{
                          color: "#374151",
                          fontWeight: 600,
                        }}
                      >
                        {plan.leadLimit === 0
                          ? "Unlimited"
                          : plan.leadLimit.toLocaleString()}
                      </span>
                    </td>
                    <td
                      style={{
                        padding: "13px 16px",
                        fontSize: "14px",
                        color: "#111827",
                        borderBottom: "1px solid #f3f4f6",
                        verticalAlign: "middle",
                      }}
                    >
                      <span
                        style={{
                          color: "#374151",
                          fontWeight: 600,
                        }}
                      >
                        {plan.userLimit === 0
                          ? "Unlimited"
                          : plan.userLimit.toLocaleString()}
                      </span>
                    </td>
                    <td
                      style={{
                        padding: "13px 16px",
                        fontSize: "14px",
                        color: "#111827",
                        borderBottom: "1px solid #f3f4f6",
                        verticalAlign: "middle",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          gap: "8px",
                        }}
                      >
                        <button
                          style={{
                            width: "30px",
                            height: "30px",
                            borderRadius: "6px",
                            border: "1px solid #bfdbfe",
                            backgroundColor: "#eff6ff",
                            color: "#2563eb",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                          onClick={() => openEdit(plan)}
                          title="Edit"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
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
                          onClick={() => setDeleteId(plan._id)}
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {showAddModal && (
        <div
          onClick={() => setShowAddModal(false)}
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
              maxWidth: "460px",
              boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
            }}
          >
            <Plans onClose={() => setShowAddModal(false)} />
          </div>
        </div>
      )}

      {showModal && (
        <div
          onClick={closeModal}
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
              maxWidth: "500px",
              boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "24px",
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
                Edit Plan
              </h2>
              <button
                onClick={closeModal}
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

            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            >
              <div
                style={{ display: "flex", flexDirection: "column", gap: "6px" }}
              >
                <label
                  style={{
                    fontSize: "13px",
                    fontWeight: "600",
                    color: "#374151",
                  }}
                >
                  Plan Name
                </label>
                <input
                  name="name"
                  placeholder="e.g. Enterprise"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
                  onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
                  style={{
                    border: "1px solid #d1d5db",
                    borderRadius: "8px",
                    padding: "10px 13px",
                    fontSize: "14px",
                    color: "#111827",
                    outline: "none",
                    backgroundColor: "#fff",
                  }}
                />
              </div>
              <div style={{ display: "flex", gap: "14px" }}>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    flex: 1,
                  }}
                >
                  <label
                    style={{
                      fontSize: "13px",
                      fontWeight: "600",
                      color: "#374151",
                    }}
                  >
                    Lead Limit <span style={{color: "#374151"}}>(set 0 for unlimited leads)</span>
                  </label>
                  <input
                    type="number"
                    name="leadLimit"
                    placeholder="e.g. 500"
                    value={formData.leadLimit}
                    onChange={handleChange}
                    required
                    onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
                    onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
                    style={{
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      padding: "10px 13px",
                      fontSize: "14px",
                      color: "#111827",
                      outline: "none",
                      backgroundColor: "#fff",
                    }}
                  />
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    flex: 1,
                  }}
                >
                  <label
                    style={{
                      fontSize: "13px",
                      fontWeight: "600",
                      color: "#374151",
                    }}
                  >
                    Staff Limit <span style={{color: "#374151"}}>(set 0 for unlimited staff)</span>
                  </label>
                  <input
                    type="number"
                    name="userLimit"
                    placeholder="e.g. 20"
                    value={formData.userLimit}
                    onChange={handleChange}
                    required
                    onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
                    onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
                    style={{
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      padding: "10px 13px",
                      fontSize: "14px",
                      color: "#111827",
                      outline: "none",
                      backgroundColor: "#fff",
                    }}
                  />
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px",
                  marginTop: "4px",
                }}
              >
                <button
                  type="button"
                  onClick={closeModal}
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
                  type="submit"
                  style={{
                    padding: "9px 20px",
                    backgroundColor: "#2563eb",
                    border: "none",
                    borderRadius: "8px",
                    color: "#fff",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                >
                  {editId ? "Save Changes" : "Create Plan"}
                </button>
              </div>
            </form>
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
              This will permanently remove the plan. Tenants on this plan may be
              affected.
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

export default PlanTable;
