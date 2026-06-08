import { useState } from "react";
import { X } from "lucide-react";
import { toast } from "react-toastify";
import { useCreateLeadMutation, useUpdateLeadStatusMutation } from "../redux/apiSlice";

const STATUS_OPTIONS = ["New", "Contacted", "Converted", "Lost"];
const SOURCE_OPTIONS = ["Manual", "Meta Ads", "Google Ads", "Website", "Other"];

const AddLead = ({ onClose, lead, staffList = [], isAdmin = false }) => {
  const [formData, setFormData] = useState(() => ({
    name:       lead?.name                    || "",
    email:      lead?.email                   || "",
    phone:      lead?.phone                   || "",
    status:     lead?.status                  || "New",
    source:     lead?.source                  || "Manual",
    assignedTo: lead?.assignedTo?._id         || lead?.assignedTo || "",
  }));

  const [createLead, { isLoading: isCreating }] = useCreateLeadMutation();
  const [updateLeadStatus, { isLoading: isUpdating }] = useUpdateLeadStatusMutation();
  const loading = isCreating || isUpdating;

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (lead) {
        const payload = { status: formData.status };
        if (isAdmin && formData.assignedTo) {
          payload.assignedTo = formData.assignedTo;
        }
        await updateLeadStatus({ leadId: lead._id, ...payload }).unwrap();
        toast.success("Lead updated successfully");
      } else {
        const payload = {
          name:   formData.name,
          email:  formData.email,
          phone:  formData.phone,
          status: formData.status,
          source: formData.source,
        };
        if (isAdmin && formData.assignedTo) {
          payload.assignedTo = formData.assignedTo;
        }
        await createLead(payload).unwrap();
        toast.success("Lead created successfully");
      }
      if (onClose) onClose();
    } catch (error) {
      toast.error(
        error?.data?.message || error?.message || "Something went wrong"
      );
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "10px 13px",
    marginTop: "6px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    boxSizing: "border-box",
    fontSize: "14px",
    color: "#111827",
    outline: "none",
    backgroundColor: "#fff",
  };

  const labelStyle = {
    fontSize: "13px",
    fontWeight: "600",
    color: "#374151",
    display: "block",
  };

  const disabledInputStyle = {
    ...inputStyle,
    backgroundColor: "#f9fafb",
    cursor: "not-allowed",
    color: "#6b7280",
  };

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <h2 style={{ fontSize: "18px", fontWeight: "700", color: "#111827", margin: 0 }}>
          {lead ? "Edit Lead" : "Create Lead"}
        </h2>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            style={{
              background: "#f3f4f6", border: "none", color: "#6b7280",
              cursor: "pointer", borderRadius: "6px", width: "30px", height: "30px",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <X size={18} />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>

        <div>
          <label style={labelStyle}>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter full name"
            value={formData.name}
            onChange={handleChange}
            required
            disabled={!!lead}
            onFocus={(e) => !lead && (e.target.style.borderColor = "#2563eb")}
            onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
            style={lead ? disabledInputStyle : inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter email address"
            value={formData.email}
            onChange={handleChange}
            disabled={!!lead}
            onFocus={(e) => !lead && (e.target.style.borderColor = "#2563eb")}
            onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
            style={lead ? disabledInputStyle : inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Phone</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter phone number"
            value={formData.phone}
            onChange={handleChange}
            required={!lead}
            disabled={!!lead}
            onFocus={(e) => !lead && (e.target.style.borderColor = "#2563eb")}
            onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
            style={lead ? disabledInputStyle : inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
            onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
            style={{ ...inputStyle, appearance: "none", cursor: "pointer" }}
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {!lead && (
          <div>
            <label style={labelStyle}>Source</label>
            <select
              name="source"
              value={formData.source}
              onChange={handleChange}
              onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
              onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
              style={{ ...inputStyle, appearance: "none", cursor: "pointer" }}
            >
              {SOURCE_OPTIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        )}

        {isAdmin && staffList.length > 0 && (
          <div>
            <label style={labelStyle}>
              Assign To
              <span style={{ fontWeight: 400, color: "#9ca3af", marginLeft: 4 }}>(optional)</span>
            </label>
            <select
              name="assignedTo"
              value={formData.assignedTo}
              onChange={handleChange}
              onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
              onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
              style={{ ...inputStyle, appearance: "none", cursor: "pointer" }}
            >
              <option value="">— Leave Unassigned —</option>
              {staffList.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name} {s.email ? `(${s.email})` : ""}
                </option>
              ))}
            </select>
          </div>
        )}

        {!isAdmin && !lead && (
          <div style={{
            padding: "10px 13px", borderRadius: "8px",
            backgroundColor: "#eff6ff", border: "1px solid #bfdbfe",
            fontSize: "13px", color: "#1d4ed8",
          }}>
            ℹ️ This lead will be automatically assigned to you.
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "6px" }}>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: "9px 18px", backgroundColor: "#f3f4f6",
                border: "1px solid #e5e7eb", borderRadius: "8px",
                color: "#374151", cursor: "pointer", fontSize: "14px", fontWeight: "600",
              }}
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "9px 20px",
              backgroundColor: loading ? "#93c5fd" : "#2563eb",
              border: "none", borderRadius: "8px", color: "#fff",
              cursor: loading ? "not-allowed" : "pointer",
              fontSize: "14px", fontWeight: "600",
            }}
          >
            {loading ? "Saving..." : lead ? "Update Lead" : "Create Lead"}
          </button>
        </div>
      </form>
    </>
  );
};

export default AddLead;
