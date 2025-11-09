import { rtkQApi } from "../rtkQApi";

const userApiSlice = rtkQApi.injectEndpoints({
  tagTypes: ['User'],
  endpoints: (builder) => ({
    userRegisteration: builder.mutation({
      query: (payload) => ({
        url: "user/saveOrUpdate",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["User"],
    }),
    updateUserStatus: builder.mutation({
      query: (userId) => ({
        url: `user/inActiveUser?userId=${userId}`,
        method: "POST",
      }),
      invalidatesTags: ["User"],
    }),
    
    getAllUsers: builder.mutation({
      query: (payload) => ({
        url: `/user/getAll`,
        method: "POST",
        body: payload,
        // providesTags: ['User'],
      }),
      invalidatesTags:['User']
    }),
    deleteSingleUser: builder.mutation({
      query: (userId) => ({
        url: `/user/delete?userId=${userId}`,
        method: "DELETE",
        // providesTags: ['User'],
      }),
      invalidatesTags:['User']
    }),
  }),
});

export const {useUpdateUserStatusMutation, useSinglePatientMutation, useUserRegisterationMutation,useGetAllUsersMutation,useDeleteSingleUserMutation } = userApiSlice;
