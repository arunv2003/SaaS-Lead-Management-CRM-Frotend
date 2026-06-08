import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:9000/api/v1",
    prepareHeaders: (headers) => {
      const token = Cookies.get("accessToken");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Lead", "Tenant", "Plan", "Staff"],
  endpoints: (builder) => ({
    //Lead Api Calls
    getLeads: builder.query({
      query: (filters = {}) => ({
        url: "/leads/getall",
        params: filters,
      }),
      providesTags: ["Lead"],
    }),
    createLead: builder.mutation({
      query: (data) => ({
        url: "/leads/create",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Lead"],
    }),
    updateLeadStatus: builder.mutation({
      query: ({ leadId, ...data }) => ({
        url: `/leads/update/${leadId}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Lead"],
    }),
    reassignLead: builder.mutation({
      query: ({ leadId, assignedTo }) => ({
        url: `/leads/update/${leadId}`,
        method: "PATCH",
        body: { assignedTo },
      }),
      invalidatesTags: ["Lead"],
    }),
    triggerIncomingWebhook: builder.mutation({
      query: ({ tenantId, data }) => ({
        url: `/leads/incoming/${tenantId}`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Lead"],
    }),
    deleteLead: builder.mutation({
      query: (id) => ({
        url: `/leads/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Lead"],
    }),

    //Tenant Api Calls

    getTenants: builder.query({
      query: () => "/users/tenants",
      providesTags: ["Tenant"],
    }),
    
    createTenant: builder.mutation({
      query: (data) => ({
        url: "/users/register",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Tenant"],
    }),
    updateTenant: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/users/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Tenant"],
    }),
    signUpTenant: builder.mutation({
      query: (data) => ({
        url: "/users/signup",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Tenant"],
    }),
    deleteTenant: builder.mutation({
      query: (id) => ({
        url: `/users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Tenant"],
    }),

    //Staff Api Calls

    getStaff: builder.query({
      query: () => "/users/staffs",
      providesTags: ["Staff"],
    }),
   

    //Plan Api Calls

    getPlans: builder.query({
      query: () => "/plans/get-all",
      providesTags: ["Plan"],
    }),
    createPlan: builder.mutation({
      query: (data) => ({
        url: "/plans/create",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Plan"],
    }),
    updatePlan: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/plans/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Plan"],
    }),
    deletePlan: builder.mutation({
      query: (id) => ({
        url: `/plans/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Plan"],
    }),
  }),
});

export const {
  useGetLeadsQuery,
  useCreateLeadMutation,
  useUpdateLeadStatusMutation,
  useReassignLeadMutation,
  useTriggerIncomingWebhookMutation,
  useDeleteLeadMutation,

  useGetTenantsQuery,
  useCreateTenantMutation,
  useUpdateTenantMutation,
  useDeleteTenantMutation,
  useSignUpTenantMutation,

  useGetStaffQuery,
  useLazyGetStaffQuery,

  useGetPlansQuery,
  useCreatePlanMutation,
  useUpdatePlanMutation,
  useDeletePlanMutation,
} = apiSlice;
