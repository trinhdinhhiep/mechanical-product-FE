import { Category } from './products'

export interface SupportItem {
  id: string
  name: string
  phone: string
  type: 'zalo' | 'skype'
}

export interface SidebarProps {
  categories: Category[]
  isLoadingCategories: boolean
}
