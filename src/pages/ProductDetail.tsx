// ─── ProductDetail.tsx ────────────────────────────────────────────────────

import { memo, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { LeftOutlined, RightOutlined, StarFilled } from '@ant-design/icons'
import { Tabs } from 'antd'
import { useGetProductBySlugQuery } from '@/services/productsApi'
import { FALLBACK_IMAGE } from '@/constants/image'

// ─── IMAGE ERROR HANDLERS ─────────────────────────────────────────────────────

const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
  e.currentTarget.src = FALLBACK_IMAGE.product
}

// ─── RELATED PRODUCTS SLIDER ──────────────────────────────────────────────────

const RelatedSlider = memo(function RelatedSlider({
  products,
}: {
  products: { id: string; slug: string; title: string; image: string }[]
}): React.JSX.Element {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: 'left' | 'right') => {
    scrollRef.current?.scrollBy({ left: dir === 'left' ? -200 : 200, behavior: 'smooth' })
  }

  return (
    <div>
      <div className='bg-[#1565c0] text-white text-sm font-bold px-3 py-2 flex items-center justify-between'>
        <span>Sản phẩm liên quan</span>
        <div className='flex gap-1'>
          <button
            onClick={() => scroll('left')}
            className='w-6 h-6 flex items-center justify-center border border-white/40 hover:bg-blue-700 rounded-sm transition-colors'
          >
            <LeftOutlined className='text-[10px]' />
          </button>
          <button
            onClick={() => scroll('right')}
            className='w-6 h-6 flex items-center justify-center border border-white/40 hover:bg-blue-700 rounded-sm transition-colors'
          >
            <RightOutlined className='text-[10px]' />
          </button>
        </div>
      </div>

      <div className='border border-gray-200 bg-white p-3'>
        <div ref={scrollRef} className='flex gap-3 overflow-x-auto scroll-smooth' style={{ scrollbarWidth: 'none' }}>
          {products.map((p) => (
            <a key={p.id} href={`/products/${p.slug}`} className='flex-shrink-0 w-28 flex flex-col items-center group'>
              <div className='w-full border border-gray-200 rounded overflow-hidden bg-gray-50 mb-1'>
                <img
                  src={p.image}
                  alt={p.title}
                  loading='lazy'
                  onError={handleImageError}
                  className='w-full h-24 object-cover transition-transform duration-300 group-hover:scale-105'
                />
              </div>
              <p className='text-[11px] text-center text-gray-700 line-clamp-2 leading-snug mb-1'>{p.title}</p>
              <span className='text-red-500 text-[11px] font-semibold'>Liên hệ</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
})

// ─── SKELETON ─────────────────────────────────────────────────────────────────

const ProductDetailSkeleton = memo(function ProductDetailSkeleton(): React.JSX.Element {
  return (
    <div className='bg-white border border-gray-200 rounded p-4 animate-pulse space-y-4'>
      <div className='flex gap-6'>
        <div className='w-52 h-52 bg-gray-100 rounded flex-shrink-0' />
        <div className='flex-1 space-y-3 pt-2'>
          <div className='h-5 bg-gray-100 rounded w-2/3' />
          <div className='h-3 bg-gray-100 rounded w-1/3' />
          <div className='h-4 bg-gray-100 rounded w-1/4' />
          <div className='h-3 bg-gray-100 rounded w-1/5' />
        </div>
      </div>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className='h-8 bg-gray-100 rounded' />
      ))}
    </div>
  )
})

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────

export default function ProductDetail(): React.JSX.Element {
  const { productSlug } = useParams<{ productSlug: string }>()
  const { data: product, isLoading, isError } = useGetProductBySlugQuery(productSlug ?? '')

  if (isLoading) return <ProductDetailSkeleton />

  if (isError || !product) {
    return (
      <div className='bg-white border border-gray-200 rounded p-8 text-center text-sm text-gray-400'>
        Không tìm thấy sản phẩm
      </div>
    )
  }

  const tabItems = [
    {
      key: 'detail',
      label: 'Chi tiết sản phẩm',
      children: (
        <div className='py-2 space-y-4'>
          {product?.detail?.description_text?.map((line, i) => (
            <p key={i} className='text-sm text-gray-700 leading-relaxed'>
              {line}
            </p>
          ))}
          {product?.description_image && (
            <img
              src={product.description_image}
              alt='Mô tả'
              className='w-full object-contain'
              onError={handleImageError}
            />
          )}
          {!!product?.specs?.length && (
            <div className='overflow-x-auto'>
              <table className='w-full text-xs border-collapse'>
                <tbody>
                  {product.specs.map((spec, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-yellow-50' : 'bg-white'}>
                      <td className='border border-gray-200 px-3 py-2 text-gray-700'>{spec}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {!!product?.detail?.points?.length && (
            <ul className='list-disc list-inside space-y-1'>
              {product.detail.points.map((pt, i) => (
                <li key={i} className='text-sm text-gray-700'>
                  {pt}
                </li>
              ))}
            </ul>
          )}
        </div>
      ),
    },
    {
      key: 'reviews',
      label: 'Đánh giá sản phẩm',
      children: <p className='text-sm text-gray-400 py-6 text-center'>Chưa có đánh giá nào</p>,
    },
    {
      key: 'tags',
      label: 'The Tags',
      children: <p className='text-sm text-gray-400 py-6 text-center'>Chưa có tags</p>,
    },
  ]

  return (
    <div className='max-w-7xl mx-auto px-2 sm:px-4 py-4 space-y-4'>
      {/* ── Hero ── */}
      <div className='bg-white border border-gray-200 rounded p-4'>
        <div className='flex flex-col sm:flex-row gap-6'>
          <div className='flex-shrink-0 w-full sm:w-52 border border-gray-200 rounded overflow-hidden bg-gray-50'>
            <img
              src={product.image}
              alt={product.title}
              onError={handleImageError}
              className='w-full h-52 object-contain p-2'
            />
          </div>

          <div className='flex-1'>
            <h1 className='text-base font-bold text-gray-800 mb-2'>{product.title}</h1>
            <p className='text-xs text-gray-500 mb-2'>
              Thương hiệu: <span className='text-gray-700'>|</span> Loại:
            </p>
            <div className='flex gap-0.5 mb-3'>
              {Array.from({ length: 5 }).map((_, i) => (
                <StarFilled key={i} className='text-yellow-400 text-sm' />
              ))}
            </div>
            <p className='text-red-500 text-base font-bold mb-3'>Liên hệ</p>
            {product.detail?.code && (
              <p className='text-xs text-gray-500'>
                Mã số: <span className='text-gray-700 font-medium'>{product.detail.code}</span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className='bg-white border border-gray-200 rounded'>
        <Tabs items={tabItems} className='px-4 pt-1' />
      </div>

      {/* ── Related ── */}
      {!!product.related_products?.length && <RelatedSlider products={product.related_products} />}
    </div>
  )
}
