import { ProductItem } from '@/services/productsApi'

// types/product.ts

interface Product {
  id: number | string // ← accept cả 2
  title: string
  image: string
  link: string
}

interface BasePageData {
  bannerImage: string
  title: string
  subtitle: string
  features: { icon: string; title: string; bg: string; border: string; iconColor: string }[]
  descriptionImage: string
  descriptionText: string[]
  products: Product[]
}

export type CategoryData = BasePageData

export interface ProductData extends BasePageData {
  videoId: string
  details: {
    code: string
    points: string[]
  }
  specs: string[]
}

export interface Category {
  id: string
  name: string
  label?: string
  children?: string[]
  products?: {
    id: string
    slug: string
    title: string
    image?: string | null
  }[]
}

export interface GetAllProductsParams {
  page: number
  limit?: number
  sort?: 'default' | 'name_asc' | 'name_desc'
}

export interface GetAllProductsResponse {
  data: ProductItem[]
  total: number
  page: number
  totalPages: number
}
