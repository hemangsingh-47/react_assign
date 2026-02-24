import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://jsonplaceholder.typicode.com' }),
    endpoints: (builder) => ({
        getUsers: builder.query({
            query: () => '/users',
        }),
        getPosts: builder.query({
            query: (userId) => `/posts${userId ? `?userId=${userId}` : ''}`,
        }),
    }),
});

export const { useGetUsersQuery, useLazyGetPostsQuery } = apiSlice;
