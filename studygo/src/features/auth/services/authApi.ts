import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { User } from '../types/User';
import { authService } from '../services/authService';

const toCustomError = (error: unknown) => ({
  status: 'CUSTOM_ERROR' as const,
  data: null,
  error: error instanceof Error ? error.message : 'An error occurred',
});

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/' }),
  endpoints: (builder) => ({
    login: builder.mutation<
      User,
      { email: string; password: string }
    >({
      queryFn: async (credentials) => {
        try {
          const user = await authService.login(
            credentials.email,
            credentials.password
          );
          return { data: user };
        } catch (error: any) {
          return { error: toCustomError(error) };
        }
      },
    }),
    register: builder.mutation<
      User,
      { email: string; password: string; name: string; role: string }
    >({
      queryFn: async (data) => {
        try {
          const user = await authService.register({
            email: data.email,
            password: data.password,
            name: data.name,
            role: data.role as any,
          });
          return { data: user };
        } catch (error: any) {
          return { error: toCustomError(error) };
        }
      },
    }),
    getCurrentUser: builder.query<User | null, void>({
      queryFn: async () => {
        try {
          const user = await authService.getCurrentUser();
          return { data: user };
        } catch (error: any) {
          return { error: toCustomError(error) };
        }
      },
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useGetCurrentUserQuery,
} = authApi;
