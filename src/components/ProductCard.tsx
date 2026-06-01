import { handleProductImageError } from '@/utils/image'
import { ROUTES } from '@/utils/routes'
import { Card } from 'antd'
import { memo } from 'react'
import { useNavigate } from 'react-router-dom'

export interface ProductCardProps {
  name: string
  img: string
  link: string
}
const ProductCard = memo(function ProductCard({ name, img, link }: ProductCardProps): React.JSX.Element {
  const navigate = useNavigate()

  return (
    <Card hoverable className='overflow-hidden group' styles={{ body: { padding: 0 } }} onClick={() => navigate(link)}>
      <div className='flex flex-col items-center p-3'>
        <div className='w-full overflow-hidden rounded mb-2 bg-gray-50 relative'>
          <img
            src={img}
            alt={name}
            loading='lazy'
            onError={handleProductImageError}
            className='w-full h-32 object-contain transition-transform duration-300 group-hover:scale-105'
          />
        </div>
        <p className='text-xs text-center text-gray-700 leading-snug mb-1 min-h-[2rem] line-clamp-2'>{name}</p>
        <div className='w-full flex justify-center'>
          <button
            className='text-red-500 text-xs font-semibold hover:text-red-700 transition-colors'
            aria-label={`Liên hệ về ${name}`}
            onClick={(e) => {
              e.stopPropagation()
              navigate(ROUTES.contact)
            }}
          >
            Liên hệ
          </button>
        </div>
      </div>
    </Card>
  )
})
export default ProductCard
