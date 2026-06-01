import { memo, useEffect, useState } from 'react'
import { AppstoreOutlined, UnorderedListOutlined } from '@ant-design/icons'

import { Select, Pagination, Tooltip } from 'antd'

import { useGetAllCategoriesQuery, useGetAllProductsQuery, useGetCategoryProductsQuery } from '@/services/productsApi'
import { PageLayout } from '@/layouts/PageLayout '
import CategoryMenu from '@/components/Sidebar/CategoryMenu'
import { Link, useParams } from 'react-router-dom'
import { handleProductImageError } from '@/utils/image'
import ProductCard from '@/components/ProductCard'
import { FALLBACK_IMAGE } from '@/constants/image'
import HotProductsSection from '@/components/Sidebar/HotProductsSection'
import SupportSection from '@/components/Sidebar/SupportSection'

// ─── TYPES ────────────────────────────────────────────────────────────────────

type ViewMode = 'grid' | 'list'
type SortOption = 'default' | 'name_asc' | 'name_desc'
interface ProductCardProps {
  name: string
  img: string
  link: string
}

// ─── PRODUCT LIST ITEM ────────────────────────────────────────────────────────
const ProductListItem = memo(function ProductListItem({ name, img, link }: ProductCardProps): React.JSX.Element {
  return (
    <Link to={link} className='flex items-center gap-3 py-3 cursor-pointer group'>
      <div className='relative w-16 h-16 flex-shrink-0 border border-gray-200 rounded overflow-hidden bg-gray-50'>
        <img
          src={img}
          alt={name}
          loading='lazy'
          onError={handleProductImageError}
          className='w-full h-full object-cover transition-transform duration-300 group-hover:scale-105'
        />
      </div>
      <div className='flex-1 min-w-0'>
        <p className='text-sm text-gray-700 group-hover:text-[#1565c0] leading-snug line-clamp-2 mb-1'>{name}</p>
        <button
          className='text-red-500 text-xs font-semibold hover:text-red-700 transition-colors'
          aria-label={`Liên hệ về ${name}`}
        >
          Liên hệ
        </button>
      </div>
    </Link>
  )
})

// ─── ALL PRODUCTS SECTION──────────────────────

const ProductListSection = memo(function AllProductsSection({
  selectedSlug,
}: {
  selectedSlug: string | null
}): React.JSX.Element {
  const [page, setPage] = useState(1)
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [sort, setSort] = useState<SortOption>('default')
  const PAGE_SIZE = 5

  // Reset page khi đổi category
  useEffect(() => {
    setPage(1)
  }, [selectedSlug])

  const { data: categories = [] } = useGetAllCategoriesQuery()

  const allQuery = useGetAllProductsQuery({ page, limit: PAGE_SIZE, sort }, { skip: selectedSlug !== null })

  const categoryQuery = useGetCategoryProductsQuery(
    { slug: selectedSlug ?? '', page, limit: PAGE_SIZE },
    { skip: selectedSlug === null },
  )

  const { data, isFetching } = selectedSlug !== null ? categoryQuery : allQuery

  const title = selectedSlug ? (categories.find((c) => c.slug === selectedSlug)?.name ?? 'Sản phẩm') : 'Tất cả sản phẩm'

  return (
    <div className='bg-white rounded border border-gray-200'>
      {/* ── Header ── */}
      <div className='flex items-center justify-between bg-[#1565c0] px-4 py-3'>
        <span className='font-bold text-sm text-white tracking-wide uppercase'>{title}</span>

        <div className='flex items-center gap-3'>
          {/* Sort */}
          <div className='flex items-center gap-2'>
            <span className='text-white text-xs'>Sắp xếp theo:</span>
            <Select
              size='small'
              value={sort}
              onChange={(v) => {
                setSort(v)
                setPage(1)
              }}
              className='w-28 text-xs'
              options={[
                { value: 'default', label: 'Mặc định' },
                { value: 'name_asc', label: 'Tên A → Z' },
                { value: 'name_desc', label: 'Tên Z → A' },
              ]}
            />
          </div>

          {/* View toggle */}
          <div className='flex gap-1'>
            <Tooltip title='Dạng lưới'>
              <button
                onClick={() => setViewMode('grid')}
                className={`w-7 h-7 flex items-center justify-center rounded transition-colors
                  ${viewMode === 'grid' ? 'bg-white text-[#1565c0]' : 'text-white hover:bg-blue-700'}`}
                aria-label='Xem dạng lưới'
              >
                <AppstoreOutlined />
              </button>
            </Tooltip>
            <Tooltip title='Dạng danh sách'>
              <button
                onClick={() => setViewMode('list')}
                className={`w-7 h-7 flex items-center justify-center rounded transition-colors
                  ${viewMode === 'list' ? 'bg-white text-[#1565c0]' : 'text-white hover:bg-blue-700'}`}
                aria-label='Xem dạng danh sách'
              >
                <UnorderedListOutlined />
              </button>
            </Tooltip>
          </div>
        </div>
      </div>

      {/* ── Product Grid / List ── */}
      <div className='p-3'>
        {isFetching ? (
          /* Skeleton */
          <div
            className={
              viewMode === 'grid' ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3' : 'flex flex-col gap-2'
            }
          >
            {Array.from({ length: PAGE_SIZE }).map((_, i) =>
              viewMode === 'grid' ? (
                <div key={i} className='flex flex-col items-center gap-2'>
                  <div className='w-full h-36 bg-gray-100 rounded animate-pulse' />
                  <div className='w-3/4 h-3 bg-gray-100 rounded animate-pulse' />
                  <div className='w-1/3 h-3 bg-gray-100 rounded animate-pulse' />
                </div>
              ) : (
                <div key={i} className='flex gap-3 items-center'>
                  <div className='w-16 h-16 bg-gray-100 rounded animate-pulse flex-shrink-0' />
                  <div className='flex-1 space-y-2'>
                    <div className='h-3 bg-gray-100 rounded animate-pulse w-2/3' />
                    <div className='h-3 bg-gray-100 rounded animate-pulse w-1/4' />
                  </div>
                </div>
              ),
            )}
          </div>
        ) : !data?.data.length ? (
          <p className='text-center text-gray-400 text-sm py-10'>Chưa có sản phẩm</p>
        ) : viewMode === 'grid' ? (
          /* ── GRID VIEW ── */
          <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3'>
            {data.data.map((p) => (
              <ProductCard key={p.id} name={p.title} img={p.image ?? FALLBACK_IMAGE.product} link={p.link} />
            ))}
          </div>
        ) : (
          /* ── LIST VIEW ── */
          <div className='divide-y divide-gray-100'>
            {data.data.map((p) => (
              <ProductListItem key={p.id} name={p.title} img={p.image ?? FALLBACK_IMAGE.product} link={p.link} />
            ))}
          </div>
        )}
      </div>

      {/* ── Pagination ── */}
      {(data?.totalPages ?? 0) > 1 && (
        <div className='flex justify-center py-4 border-t border-gray-100'>
          <Pagination
            current={page}
            total={(data?.totalPages ?? 1) * PAGE_SIZE}
            pageSize={PAGE_SIZE}
            onChange={(p) => {
              setPage(p)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            showSizeChanger={false}
          />
        </div>
      )}
    </div>
  )
})
// ─── MAIN PAGE ────────────────────────────────────────────────────────────────

export default function Products(): React.JSX.Element {
  const { categorySlug } = useParams()

  const { data: categories = [], isLoading: isLoadingCategories } = useGetAllCategoriesQuery()

  return (
    <PageLayout
      sidebarSlot={
        <>
          <CategoryMenu categories={categories} isLoading={isLoadingCategories} />
          <HotProductsSection />
        </>
      }
      children={
        <main className='flex-1 w-full lg:min-w-0'>
          <ProductListSection selectedSlug={categorySlug ?? null} />
          <div className='flex flex-col gap-4 lg:hidden'>
            <HotProductsSection />
            <SupportSection />
          </div>
        </main>
      }
    />
  )
}
