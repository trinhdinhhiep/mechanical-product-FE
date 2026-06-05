import { createApi } from '@reduxjs/toolkit/query/react'
import { baseQuery } from './base'

export interface CreateContactPayload {
  name: string
  email?: string
  phone?: string
  notes?: string
}

export interface ContactResponse {
  data: {
    id: number
    name: string
    email: string | null
    phone: string | null
    notes: string | null
    created_at: string
  }
}

export const contactApi = createApi({
  reducerPath: 'contactApi',
  baseQuery,
  endpoints: (builder) => ({
    createContact: builder.mutation<ContactResponse, CreateContactPayload>({
      query: (body) => ({
        url: '/contacts',
        method: 'POST',
        body,
      }),
    }),
  }),
})

export const { useCreateContactMutation } = contactApi
