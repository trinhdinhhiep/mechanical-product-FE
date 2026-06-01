import { FALLBACK_IMAGE } from '@/constants/image'
export const handleProductImageError = (e: React.SyntheticEvent<HTMLImageElement>): void => {
  e.currentTarget.src = FALLBACK_IMAGE.product
}

export const handleSidebarImageError = (e: React.SyntheticEvent<HTMLImageElement>): void => {
  e.currentTarget.src = FALLBACK_IMAGE.sidebar
}
