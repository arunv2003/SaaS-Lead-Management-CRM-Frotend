import { useState } from "react";
import { X } from "lucide-react";
import { toast } from "react-toastify";
import { useCreatePlanMutation } from "../redux/apiSlice";

const Plans = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    leadLimit: 0,
    userLimit: 0,
  });

  const [createPlan] = useCreatePlanMutation();

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    setFormData({
      ...formData,
      [name]: type === "number" ? Number(value) : value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createPlan(formData).unwrap();
      toast.success("Plan created successfully");
      if (onClose) onClose();
    } catch (err) {
      toast.error(err?.data?.message || err?.message || "Failed to create plan");
    }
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
          Add Plan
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
        style={{ display: "flex", flexDirection: "column", gap: "16px" }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <label
            style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}
          >
            Plan Name
          </label>
          <input
            type="text"
            name="name"
            placeholder="Enter plan name"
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
              boxSizing: "border-box",
              width: "100%",
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <label
            style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}
          >
            Lead Limit (set 0 for unlimited leads)
          </label>
          <input
            type="number"
            name="leadLimit"
            placeholder="Enter lead limit"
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
              boxSizing: "border-box",
              width: "100%",
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <label
            style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}
          >
            Staff Limit (set 0 for unlimited staff)
          </label>
          <input
            type="number"
            name="userLimit"
            placeholder="Enter staff limit"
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
              boxSizing: "border-box",
              width: "100%",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "10px",
            marginTop: "4px",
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
            Add Plan
          </button>
        </div>
      </form>
    </>
  );
};

export default Plans;
