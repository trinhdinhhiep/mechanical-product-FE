import { FALLBACK_IMAGE } from '@/constants/image'
import { useGetHotProductsQuery } from '@/services/productsApi'
import { memo } from 'react'
import { useNavigate } from 'react-router-dom'

const HotProductsSection = memo(function HotProductsSection(): React.JSX.Element {
  const navigate = useNavigate()
  const { data: hotProducts = [], isLoading: isLoadingHotProducts } = useGetHotProductsQuery()
  const handleSidebarImageError = (e: React.SyntheticEvent<HTMLImageElement>): void => {
    e.currentTarget.src = FALLBACK_IMAGE.sidebar
  }

  return (
    <div>
      <div>
        <div className='bg-[#1565c0] text-white text-sm font-bold px-3 py-2 flex items-center'>
          <span>Sản phẩm bán chạy</span>
        </div>
        <div className='border border-gray-200 bg-white divide-y divide-gray-100'>
          {isLoadingHotProducts ? (
            <div className='px-3 py-3 text-xs text-gray-500'>Đang tải...</div>
          ) : hotProducts.length === 0 ? (
            <div className='px-3 py-3 text-xs text-gray-500'>Chưa có sản phẩm nào</div>
          ) : (
            hotProducts.map((p) => (
              <div
                key={p.id}
                className='flex items-center gap-2 px-2 py-2 cursor-pointer group'
                onClick={() => navigate(p.link)}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  loading='lazy'
                  onError={handleSidebarImageError}
                  className='w-12 h-12 object-cover border border-gray-200 rounded flex-shrink-0 transition-transform duration-200 group-hover:scale-110'
                />
                <div>
                  <p className='text-xs text-gray-700 group-hover:text-[#1565c0] group-hover:font-semibold leading-snug line-clamp-2'>
                    {p.title}
                  </p>
                  <button
                    className='text-red-500 text-xs font-semibold hover:text-red-700 transition-colors'
                    aria-label={`Liên hệ về ${p.title}`}
                    onClick={(e) => {
                      e.stopPropagation()
                      navigate('/contact')
                    }}
                  >
                    Liên hệ
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
})
export default HotProductsSection
