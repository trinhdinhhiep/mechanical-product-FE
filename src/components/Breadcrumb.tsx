import { Link, useLocation } from 'react-router-dom'
import { useGetAllCategoriesQuery } from '@/services/productsApi'
import { ROUTES } from '@/utils/routes'
import { SHOW_BREADCRUMB_ROUTES } from '@/utils/breadcrumb'

const STATIC_LABEL_MAP: Record<string, string> = {
  products: 'Sản phẩm',
}

export const Breadcrumb = () => {
  const location = useLocation()
  const { data: categories = [] } = useGetAllCategoriesQuery()

  if (!SHOW_BREADCRUMB_ROUTES.some((route) => location.pathname === route || location.pathname.startsWith(route + '/')))
    return null

  // Build slug → label từ categories data
  const dynamicLabelMap: Record<string, string> = {}
  categories.forEach((cat) => {
    dynamicLabelMap[cat.slug] = cat.name
    cat.products.forEach((p) => {
      dynamicLabelMap[p.slug] = p.title
    })
  })

  const labelMap = { ...STATIC_LABEL_MAP, ...dynamicLabelMap }

  const segments = location.pathname.split('/').filter(Boolean)

  return (
    <div className='max-w-7xl mx-auto px-2 sm:px-4 py-2 text-sm'>
      <Link to={ROUTES.home} className='text-gray-500 hover:text-gray-700'>
        Trang chủ
      </Link>
      {segments.map((seg, i) => {
        const path = '/' + segments.slice(0, i + 1).join('/')
        const isLast = i === segments.length - 1
        const label = labelMap[seg] ?? seg

        return (
          <span key={path}>
            <span className='mx-1 text-gray-400'>/</span>
            {isLast ? (
              <span className='text-red-600 font-medium'>{label}</span>
            ) : (
              <Link to={path} className='text-gray-500 hover:text-gray-700'>
                {label}
              </Link>
            )}
          </span>
        )
      })}
    </div>
  )
}
