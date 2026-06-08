import { useState } from "react";
import { Plus, Pencil, X, RefreshCw, Zap, UserCheck } from "lucide-react";
import { toast } from "react-toastify";
import AddLead from "../pages/addLead";
import {
  useGetLeadsQuery,
  useGetStaffQuery,
  useGetPlansQuery,
  useUpdateLeadStatusMutation,
  useReassignLeadMutation,
  useTriggerIncomingWebhookMutation,
} from "../redux/apiSlice";

const getUserFromStorage = () => {
  try {
    const raw = localStorage.getItem("user");
    if (!raw || raw === "undefined") return null;
    const parsed = JSON.parse(raw);
    return typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
};

const STATUS_COLORS = {
  New: { bg: "#dbeafe", color: "#1d4ed8" },
  Contacted: { bg: "#fef3c7", color: "#b45309" },
  Converted: { bg: "#dcfce7", color: "#15803d" },
  Lost: { bg: "#fee2e2", color: "#dc2626" },
};

const SOURCE_COLORS = {
  Manual: { bg: "#f3f4f6", color: "#374151" },
  "Meta Ads": { bg: "#ede9fe", color: "#6d28d9" },
  "Google Ads": { bg: "#fef9c3", color: "#854d0e" },
  Website: { bg: "#d1fae5", color: "#065f46" },
  Other: { bg: "#e0f2fe", color: "#0369a1" },
};

const PIPELINE_STAGES = ["New", "Contacted", "Converted", "Lost"];

const WEBHOOK_DUMMY = {
  name: "Auto Lead",
  phone: "9999900000",
  email: "autolead@example.com",
  source: "Meta Ads",
};

const LeadTable = () => {
  const currentUser = getUserFromStorage();
  const isAdmin =
    currentUser?.role === "admin" || currentUser?.role === "super_admin";

  const {
    data: leadsData,
    isLoading: leadsLoading,
    refetch: refetchLeads,
  } = useGetLeadsQuery();
  const leads = leadsData?.leads || [];

  const { data: staffData } = useGetStaffQuery(undefined, { skip: !isAdmin });
  const staffList = staffData?.users || staffData?.staffs || [];

  const { data: plansData } = useGetPlansQuery(undefined, { skip: !isAdmin });
  const plans = plansData?.plans || [];

  const [updateLeadStatus] = useUpdateLeadStatusMutation();
  const [reassignLead] = useReassignLeadMutation();
  const [triggerWebhook, { isLoading: webhookLoading }] =
    useTriggerIncomingWebhookMutation();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editLead, setEditLead] = useState(null);
  const [reassignLeadId, setReassignLeadId] = useState(null);
  const [reassignTarget, setReassignTarget] = useState("");

  const currentPlanId =
    typeof currentUser?.plan === "object"
      ? currentUser?.plan?._id
      : currentUser?.plan;
  const currentPlan = plans.find((p) => p._id === currentPlanId);
  const leadLimit = currentPlan?.leadLimit;
  const leadsUsed = leads.length;
  const isLimitReached =
    leadLimit != null && leadLimit !== 0 && leadsUsed >= leadLimit;

  const handleStatusChange = async (lead, newStatus) => {
    if (lead.status === newStatus) return;
    try {
      await updateLeadStatus({ leadId: lead._id, status: newStatus }).unwrap();
      toast.success(`Status moved to "${newStatus}"`);
    } catch (err) {
      console.log("Error updating status", err);
    }
  };

  const openReassign = (lead) => {
    setReassignLeadId(lead._id);
    setReassignTarget(lead.assignedTo?._id || "");
  };

  const confirmReassign = async () => {
    if (!reassignTarget) {
      toast.warning("Please select an agent to assign");
      return;
    }
    try {
      await reassignLead({
        leadId: reassignLeadId,
        assignedTo: reassignTarget,
      }).unwrap();
      toast.success("Lead re-assigned successfully");
      setReassignLeadId(null);
    } catch (err) {
      console.log("Error reassigning lead", err);
    }
  };
  const handleWebhook = async () => {
    const tenantId = currentUser?.tenantId || currentUser?._id;
    if (!tenantId) {
      toast.error("Cannot determine your Tenant ID");
      return;
    }
    try {
      await triggerWebhook({ tenantId, data: WEBHOOK_DUMMY }).unwrap();
    } catch (err) {
      toast.error(
        err?.data?.message || err?.message || "Error triggering webhook",
      );
      console.log("Error triggering webhook", err);
    }
  };

  const thStyle = {
    padding: "12px 16px",
    textAlign: "left",
    fontWeight: 700,
    fontSize: "12px",
    color: "#6b7280",
    borderBottom: "1px solid #e5e7eb",
    textTransform: "uppercase",
    letterSpacing: "0.6px",
    whiteSpace: "nowrap",
  };

  const tdStyle = {
    padding: "12px 16px",
    borderBottom: "1px solid #f3f4f6",
    verticalAlign: "middle",
    fontSize: "14px",
    color: "#374151",
  };

  const badgeStyle = (colors) => ({
    padding: "3px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: 600,
    backgroundColor: colors?.bg || "#f3f4f6",
    color: colors?.color || "#374151",
    whiteSpace: "nowrap",
  });

  const iconBtnStyle = (border, bg, color) => ({
    width: 30,
    height: 30,
    borderRadius: 6,
    border: `1px solid ${border}`,
    backgroundColor: bg,
    color,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  });

  return (
    <div
      style={{
        width: "100%",
        padding: "20px",
        backgroundColor: "#fff",
        borderRadius: 10,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        <div>
          <h1
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: "#111827",
              margin: 0,
            }}
          >
            Lead Management
          </h1>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginTop: 8,
            }}
          >
            <p style={{ fontSize: 13, color: "#6b7280", margin: 0 }}>
              {leads.length} lead{leads.length !== 1 ? "s" : ""} in pipeline
            </p>
            {isAdmin && leadLimit != null && (
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: isLimitReached ? "#dc2626" : "#2563eb",
                  }}
                >
                  (Leads Used: {leadsUsed} / {leadLimit})
                </span>
                <div
                  style={{
                    width: "100px",
                    height: "6px",
                    backgroundColor: "#e5e7eb",
                    borderRadius: "3px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${Math.min((leadsUsed / leadLimit) * 100, 100)}%`,
                      height: "100%",
                      backgroundColor: isLimitReached ? "#dc2626" : "#2563eb",
                      transition: "width 0.3s ease",
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button
            onClick={() => refetchLeads()}
            title="Refresh"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "9px 14px",
              backgroundColor: "#f9fafb",
              border: "1px solid #e5e7eb",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 600,
              color: "#374151",
            }}
          >
            <RefreshCw size={14} /> Refresh
          </button>

          {isAdmin && (
            <button
              onClick={handleWebhook}
              disabled={webhookLoading}
              title="Simulate incoming webhook (Round-Robin assignment)"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "9px 14px",
                backgroundColor: webhookLoading ? "#f3f4f6" : "#ede9fe",
                border: "1px solid #c4b5fd",
                borderRadius: 8,
                cursor: webhookLoading ? "not-allowed" : "pointer",
                fontSize: 13,
                fontWeight: 600,
                color: "#6d28d9",
              }}
            >
              <Zap size={14} />
              {webhookLoading ? "Ingesting…" : "Simulate Webhook"}
            </button>
          )}
          <button
            id="create-lead-btn"
            onClick={() => {
              setEditLead(null);
              setShowCreateModal(true);
            }}
            disabled={isLimitReached && isAdmin}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "9px 18px",
              backgroundColor:
                isLimitReached && isAdmin ? "#9ca3af" : "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              cursor: isLimitReached && isAdmin ? "not-allowed" : "pointer",
              fontSize: 14,
              fontWeight: 600,
              opacity: isLimitReached && isAdmin ? 0.7 : 1,
            }}
          >
            <Plus size={15} /> Create Lead
          </button>
        </div>
      </div>

      {isLimitReached && isAdmin && (
        <div
          style={{
            marginBottom: 20,
            padding: 16,
            backgroundColor: "#fef2f2",
            border: "1px solid #fecaca",
            borderRadius: 8,
            color: "#991b1b",
            fontSize: 14,
            fontWeight: 500,
          }}
        >
          ⚠️ You have reached your lead limit ({leadLimit}). Upgrade to Premium
          to add more leads.
        </div>
      )}

      <div
        style={{
          overflowX: "auto",
          border: "1px solid #e5e7eb",
          borderRadius: 10,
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
              {[
                "Name",
                "Email",
                "Phone",
                "Status",
                "Source",
                "Assigned To",
                "Actions",
              ].map((h) => (
                <th key={h} style={thStyle}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {leadsLoading ? (
              <tr>
                <td
                  colSpan={7}
                  style={{
                    ...tdStyle,
                    textAlign: "center",
                    padding: "40px 16px",
                    color: "#9ca3af",
                  }}
                >
                  Loading leads…
                </td>
              </tr>
            ) : leads.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  style={{
                    ...tdStyle,
                    textAlign: "center",
                    padding: "40px 16px",
                    color: "#9ca3af",
                  }}
                >
                  No leads found. Create your first lead or simulate a webhook.
                </td>
              </tr>
            ) : (
              leads.map((lead) => {
                const sc = STATUS_COLORS[lead.status] || STATUS_COLORS.New;
                const rc = SOURCE_COLORS[lead.source] || SOURCE_COLORS.Other;
                return (
                  <tr
                    key={lead._id}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor = "#f9fafb")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor = "#fff")
                    }
                    style={{
                      backgroundColor: "#fff",
                      transition: "background 0.15s",
                    }}
                  >
                    <td style={tdStyle}>
                      <span style={{ fontWeight: 600, color: "#111827" }}>
                        {lead.name}
                      </span>
                    </td>

                    <td style={tdStyle}>
                      <span style={{ color: "#6b7280" }}>
                        {lead.email || "—"}
                      </span>
                    </td>

                    <td style={tdStyle}>{lead.phone}</td>

                    <td style={tdStyle}>
                      <select
                        value={lead.status}
                        onChange={(e) =>
                          handleStatusChange(lead, e.target.value)
                        }
                        style={{
                          ...badgeStyle(sc),
                          border: "none",
                          outline: "none",
                          cursor: "pointer",
                          appearance: "none",
                          WebkitAppearance: "none",
                          paddingRight: 20,
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "right 6px center",
                        }}
                      >
                        {PIPELINE_STAGES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td style={tdStyle}>
                      <span style={badgeStyle(rc)}>{lead.source}</span>
                    </td>

                    <td style={tdStyle}>
                      {lead.assignedTo ? (
                        <span style={{ color: "#111827", fontWeight: 500 }}>
                          {lead.assignedTo.name}
                        </span>
                      ) : (
                        <span style={{ color: "#9ca3af", fontStyle: "italic" }}>
                          Unassigned
                        </span>
                      )}
                    </td>

                    <td style={tdStyle}>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button
                          title="Edit Lead"
                          onClick={() => {
                            setEditLead(lead);
                            setShowCreateModal(true);
                          }}
                          style={iconBtnStyle("#bfdbfe", "#eff6ff", "#2563eb")}
                        >
                          <Pencil size={14} />
                        </button>

                        {isAdmin && (
                          <button
                            title="Re-assign Lead"
                            onClick={() => openReassign(lead)}
                            style={iconBtnStyle(
                              "#bbf7d0",
                              "#f0fdf4",
                              "#15803d",
                            )}
                          >
                            <UserCheck size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {showCreateModal && (
        <div
          onClick={() => {
            setShowCreateModal(false);
            setEditLead(null);
          }}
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
              borderRadius: 12,
              padding: 28,
              width: "100%",
              maxWidth: 480,
              boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
            }}
          >
            <AddLead
              key={editLead?._id || "new"}
              onClose={() => {
                setShowCreateModal(false);
                setEditLead(null);
              }}
              lead={editLead}
              staffList={staffList}
              isAdmin={isAdmin}
            />
          </div>
        </div>
      )}

      {reassignLeadId && (
        <div
          onClick={() => setReassignLeadId(null)}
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
              borderRadius: 12,
              padding: 28,
              width: "100%",
              maxWidth: 400,
              boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 20,
              }}
            >
              <h2
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#111827",
                  margin: 0,
                }}
              >
                Re-assign Lead
              </h2>
              <button
                onClick={() => setReassignLeadId(null)}
                style={{
                  background: "#f3f4f6",
                  border: "none",
                  color: "#6b7280",
                  cursor: "pointer",
                  borderRadius: 6,
                  width: 30,
                  height: 30,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <X size={18} />
              </button>
            </div>

            <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 16 }}>
              Select an agent to assign this lead to:
            </p>

            <select
              value={reassignTarget}
              onChange={(e) => setReassignTarget(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 13px",
                border: "1px solid #d1d5db",
                borderRadius: 8,
                fontSize: 14,
                color: "#111827",
                outline: "none",
                backgroundColor: "#fff",
                marginBottom: 20,
              }}
            >
              <option value="">— Select Agent —</option>
              {staffList.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name} ({s.email})
                </option>
              ))}
            </select>

            <div
              style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}
            >
              <button
                onClick={() => setReassignLeadId(null)}
                style={{
                  padding: "9px 18px",
                  backgroundColor: "#f3f4f6",
                  border: "1px solid #e5e7eb",
                  borderRadius: 8,
                  color: "#374151",
                  cursor: "pointer",
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                Cancel
              </button>
              <button
                onClick={confirmReassign}
                style={{
                  padding: "9px 20px",
                  backgroundColor: "#15803d",
                  border: "none",
                  borderRadius: 8,
                  color: "#fff",
                  cursor: "pointer",
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                Confirm Re-assign
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeadTable;
