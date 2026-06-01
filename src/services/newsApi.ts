import { createApi } from '@reduxjs/toolkit/query/react'
import type { Article, CreateArticlePayload } from '@/types/article'
import { baseQuery } from './base'

// ── Types ────────────────────────────────────────────────────
export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface NewsListResponse {
  data: Article[]
  pagination: PaginationMeta
}

export interface NewsDetailResponse {
  data: Article
}

export interface FeaturedArticle {
  id: number
  slug: string
  title: string
  excerpt: string
  thumbnail: string
  author: string
}

export interface FeaturedArticlesResponse {
  data: FeaturedArticle[]
}

export interface NewsListParams {
  page?: number
  limit?: number
  category?: string
  tag?: string
}

// 🔥 UPDATED: Extend CreateArticlePayload với is_featured
export interface CreateArticleWithFeaturedPayload extends CreateArticlePayload {
  is_featured?: boolean
}

// BE trả về shape này
interface BeNewsListResponse {
  data: Article[]
  meta: PaginationMeta
}

// ── RTK Query API ────────────────────────────────────────────
export const newsApi = createApi({
  reducerPath: 'newsApi',
  baseQuery: baseQuery,
  tagTypes: ['Articles', 'FeaturedArticles'], // 👈 thêm tag cho featured articles
  endpoints: (builder) => ({
    getNewsList: builder.query<NewsListResponse, NewsListParams>({
      query: ({ page = 1, limit = 5, category } = {}) => ({
        url: '/articles',
        params: { page, limit, ...(category && { category }) },
      }),
      // map meta → pagination để FE không cần đổi gì
      transformResponse: (res: BeNewsListResponse): NewsListResponse => ({
        data: res.data,
        pagination: res.meta,
      }),
      providesTags: ['Articles'], // 👈 gắn tag để tự refetch sau khi mutate
    }),

    getNewsBySlug: builder.query<NewsDetailResponse, string>({
      query: (slug) => `/articles/${slug}`,
    }),

    // 🔥 NEW: GET /articles/featured — Tin tức featured (admin chọn)
    getFeaturedArticles: builder.query<FeaturedArticle[], void>({
      query: () => '/articles/featured',
      transformResponse: (res: FeaturedArticlesResponse) => res.data,
      providesTags: ['FeaturedArticles'],
    }),

    // 🔥 UPDATED: POST /articles — Thêm is_featured field
    createArticle: builder.mutation<void, CreateArticleWithFeaturedPayload>({
      query: (body) => ({ url: '/articles', method: 'POST', body }),
      invalidatesTags: ['Articles', 'FeaturedArticles'],
    }),

    // DELETE /articles/:id
    deleteArticle: builder.mutation<{ message: string }, string>({
      query: (id) => ({
        url: `/articles/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Articles', 'FeaturedArticles'], // 👈 invalidate cả featured articles
    }),
  }),
})

export const {
  useGetNewsListQuery,
  useGetNewsBySlugQuery,
  useGetFeaturedArticlesQuery,
  useCreateArticleMutation,
  useDeleteArticleMutation,
} = newsApi
