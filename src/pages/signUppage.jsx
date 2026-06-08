import { useState } from "react";
import { X } from "lucide-react";
import { toast } from "react-toastify";
import {
  useGetPlansQuery,
  useUpdateTenantMutation,
  useSignUpTenantMutation,
} from "../redux/apiSlice";
import { useNavigate } from "react-router-dom";

const SignupPage = ({ onClose, getAllTenants, tenant = null }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: tenant?.name || "",
    email: tenant?.email || "",
    password: "",
    phone: tenant?.phone || "",
    plan: tenant?.plan?._id || tenant?.plan || "",
    role: tenant?.role || "admin",
  });

  const { data: plansData } = useGetPlansQuery();
  const plans = plansData?.plans || [];

  const [updateTenant] = useUpdateTenantMutation();
  const [signUpTenant] = useSignUpTenantMutation();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = { ...formData };
      if (tenant && !payload.password) {
        delete payload.password;
      }

      if (tenant) {
        await updateTenant({ id: tenant._id, ...payload }).unwrap();
        toast.success("Tenant updated successfully");
      } else {
        await signUpTenant(payload).unwrap();
        toast.success("Tenant created successfully");
        navigate("/login");
      }

      if (onClose) onClose();
      if (getAllTenants) getAllTenants();
    } catch (error) {
      toast.error(
        error?.data?.message ||
          error?.response?.data?.message ||
          error?.message ||
          "Operation failed",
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
          {tenant ? "Edit Tenant" : "Create Tenant"}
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
            required={!tenant}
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

        <div>
          <label style={labelStyle}>Plan</label>
          <select
            name="plan"
            value={formData.plan}
            onChange={handleChange}
            required
            style={{ ...inputStyle, appearance: "none", cursor: "pointer" }}
          >
            <option value="">Select Plan</option>
            {plans.map((plan) => (
              <option key={plan._id} value={plan._id}>
                {plan.name}
              </option>
            ))}
          </select>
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
            {tenant ? "Update Tenant" : "Create Tenant"}
          </button>
        </div>
      </form>
    </>
  );
};

export default SignupPage;
