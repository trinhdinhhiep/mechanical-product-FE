import { memo } from 'react'
import { CategoryNavItem } from '@/services/productsApi'
import { Link, useParams } from 'react-router-dom'

interface CategoryMenuProps {
  categories: CategoryNavItem[]
  isLoading: boolean
  selectedSlug?: string | null
  onSelectCategory?: (slug: string | null) => void
}

const CategoryMenu = memo(function CategoryMenu({
  categories,
  isLoading,
  // selectedSlug,
  // onSelectCategory,
}: CategoryMenuProps): React.JSX.Element {
  const { categorySlug } = useParams()
  return (
    <div>
      <div className='bg-[#c62828] text-white text-sm font-bold px-3 py-2 uppercase tracking-wide'>
        Danh mục sản phẩm
      </div>

      <ul className='border border-gray-200 bg-white'>
        {/* Item "Tất cả sản phẩm" */}
        {/* <li>
          <button
            onClick={() => onSelectCategory(null)}
            className={`w-full text-left px-3 py-[7px] text-xs border-b border-gray-100 transition-colors
              ${
                selectedSlug === null
                  ? 'text-[#c62828] font-semibold bg-red-50'
                  : 'text-gray-700 hover:text-[#c62828] hover:font-semibold'
              }`}
          >
            Tất cả sản phẩm
          </button>
        </li> */}

        {isLoading ? (
          <li className='px-3 py-3 text-sm text-gray-500'>Đang tải danh mục...</li>
        ) : categories.length === 0 ? (
          <li className='px-3 py-3 text-sm text-gray-500'>Chưa có danh mục nào</li>
        ) : (
          categories.map((cat) => (
            <li key={cat.id} className='group'>
              {/* <button
                onClick={() => onSelectCategory(cat.slug)}
                className={`w-full text-left px-3 py-[7px] text-xs border-b border-gray-100 transition-colors
                  ${
                    selectedSlug === cat.slug
                      ? 'text-[#c62828] font-semibold bg-red-50'
                      : 'text-gray-700 hover:text-[#c62828] hover:font-semibold'
                  }`}
              >
                {cat.name}
              </button> */}
              <Link
                to={`/products/${cat.slug}`}
                className={`w-full flex items-center justify-between px-3 py-[7px] text-sm border-b border-gray-100 transition-colors text-left bg-white text-gray-700 group-hover:text-[#c62828] group-hover:font-semibold
                  ${
                    categorySlug === cat.slug
                      ? 'text-[#c62828] font-semibold bg-red-50'
                      : 'text-gray-700 hover:text-[#c62828] hover:font-semibold'
                  }`}
              >
                {cat.name}
              </Link>
            </li>
          ))
        )}
      </ul>
    </div>
  )
})

export default CategoryMenu
