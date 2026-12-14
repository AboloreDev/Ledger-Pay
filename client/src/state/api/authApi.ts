import { notifyAuthChange } from "../../hooks/is_authenticated";
import type { LoginRequest, LoginResponse, RegisterRequest, RegisterResponse } from "../types/authTypes";
import type { UserResponse } from "../types/UserTypes";
import { baseApi } from "./baseApi";

export const authApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
    register: builder.mutation<RegisterResponse, RegisterRequest>({
      query: (credentials) => ({
        url: "/merchants/register-merchant",
        method: "POST",
        body: credentials,
      }),
      invalidatesTags: ["Auth"],
    }),

    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: "/merchants/login-merchant",
        method: "POST",
        body: credentials,
      }),
     async onQueryStarted(_, { dispatch, queryFulfilled }) {
      try {
        const { data } = await queryFulfilled;
        if (typeof window !== "undefined") {
          localStorage.setItem("accessToken", data.accessToken);
          localStorage.setItem("user", JSON.stringify(data.user));
          notifyAuthChange();
        }
        // Drop anything cached for the previous user
        dispatch(baseApi.util.resetApiState());
      } catch (err) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("user");
        console.error("Login failed:", err);
      }
    },
    invalidatesTags: ["Auth", "User"],
    }),

      getCurrentUser: builder.query<UserResponse, void>({
      query: () => ({
        url: "/merchants/me",
        method: "GET",
      }),
      providesTags: ["User"],
    }),
    
      logout: builder.mutation<void, void>({
        query: () => ({
          url: "/merchants/logout",
          method: "POST",
        }),
        async onQueryStarted(_, { dispatch, queryFulfilled }) {
          try {
            await queryFulfilled;
          } catch (err) {
            console.error("Logout failed:", err);
          } finally {
            // Clear local data even if the server request fails
            if (typeof window !== "undefined") {
              localStorage.removeItem("accessToken");
              localStorage.removeItem("user");
              notifyAuthChange();
            }
            dispatch(baseApi.util.resetApiState());
          }
        },
}),
    })
})

export const { useRegisterMutation, useLoginMutation, useLogoutMutation, useGetCurrentUserQuery} = authApi;
