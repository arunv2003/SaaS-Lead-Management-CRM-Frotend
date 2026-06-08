import { useState } from "react";
import { X } from "lucide-react";
import { toast } from "react-toastify";
import {
  useCreateTenantMutation,
  useUpdateTenantMutation,
} from "../redux/apiSlice";

const StaffForm = ({ onClose, getAllStaff, staff = null }) => {
  const [formData, setFormData] = useState({
    name: staff?.name || "",
    email: staff?.email || "",
    password: "",
    phone: staff?.phone || "",
    plan: staff?.plan?._id || staff?.plan || "",
    role: staff?.role || "staff",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const [createTenant] = useCreateTenantMutation();
  const [updateTenant] = useUpdateTenantMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = { ...formData };
      if (staff && !payload.password) {
        delete payload.password;
      }

      let result;
      if (staff) {
        result = await updateTenant(staff._id, payload);
        toast.success(result?.message || "Staff updated successfully");
      } else {
        result = await createTenant(payload);
        toast.success(result?.message || "Staff created successfully");
      }

      if (onClose) onClose();
      getAllStaff();
    } catch (error) {
      console.error("Error in StaffForm submission:", error);
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Failed to submit staff form",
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

  return (
    <>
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
          {staff ? "Edit Staff" : "Create Staff"}
        </h2>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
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
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "14px" }}
      >
        <div>
          <label style={labelStyle}>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
            required
            onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
            onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
            onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
            onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
            onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
            onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Phone</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
            onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
            onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
            style={inputStyle}
          />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "10px",
            marginTop: "6px",
          }}
        >
          {onClose && (
            <button
              type="button"
              onClick={onClose}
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
          )}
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
            {staff ? "Update Staff" : "Create Staff"}
          </button>
        </div>
      </form>
    </>
  );
};

export default StaffForm;
