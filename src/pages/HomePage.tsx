import { memo, useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  PhoneOutlined,
  CarOutlined,
  CreditCardOutlined,
  CustomerServiceOutlined,
  LeftOutlined,
  RightOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { CategoryNavItem, useGetAllCategoriesQuery, useGetCategoryProductsQuery } from '@/services/productsApi'
import { useGetFeaturedArticlesQuery } from '@/services/newsApi'
import BIA1 from '@/assets/Home/bia1.png'
import BIA2 from '@/assets/Home/bia2.png'
import HEADER from '@/assets/Header/header.png'
import { FALLBACK_IMAGE } from '@/constants/image'
import { SLIDE_INTERVAL_MS } from '@/constants/time'
import { PageLayout } from '@/layouts/PageLayout '
import CategoryMenu from '@/components/Sidebar/CategoryMenu'
import ProductCard from '@/components/ProductCard'
import HotProductsSection from '@/components/Sidebar/HotProductsSection'
import SupportSection from '@/components/Sidebar/SupportSection'

// ─── TYPES ────────────────────────────────────────────────────────────────────

interface TopBarItem {
  icon: React.ReactNode
  title: string
  sub: string
  highlight?: boolean
}

interface Slide {
  title: string
  features: string[]
  image: string
  imageAlt: string
}

interface SectionHeaderProps {
  title: string
  onPrevClick?: () => void
  onNextClick?: () => void
}

// ─── DATA ────────────────────────────────────────────────────────────────────

const TOP_BAR: readonly TopBarItem[] = [
  { icon: <CarOutlined />, title: 'VẬN CHUYỂN TOÀN QUỐC', sub: '' },
  { icon: <CustomerServiceOutlined />, title: 'ĐỔI TRẢ LINH HOẠT', sub: 'Đổi trả sản phẩm khi có lỗi từ nhà cung cấp' },
  { icon: <CreditCardOutlined />, title: 'THANH TOÁN ĐA DẠNG', sub: 'Tiền mặt, thẻ tín dụng ...' },
  { icon: <PhoneOutlined />, title: 'TƯ VẤN 24/7', sub: 'Hotline: 082.5555.662 - 0969.839.640', highlight: true },
]

const SLIDES: readonly Slide[] = [
  {
    title: 'THIẾT BỊ CHỮA CHÁY\nBỘ QUỐC PHÒNG',
    features: ['Đạt tiêu chuẩn Bộ Quốc phòng, chất lượng cao', 'Đa dạng chủng loại, phù hợp mọi công trình'],
    image: BIA1,
    imageAlt: 'Thiết bị chữa cháy Bộ Quốc phòng',
  },
  {
    title: 'ỐNG PCCC\nKHÔNG HÀN NHIỆT',
    features: ['Bền bỉ, chịu nhiệt độ cao, an toàn tuyệt đối', 'Lắp đặt nhanh, tiết kiệm chi phí thi công'],
    image: BIA2,
    imageAlt: 'Ống PCCC không hàn nhiệt',
  },
]

const SectionHeader = memo(function SectionHeader({
  title,
  onPrevClick,
  onNextClick,
}: SectionHeaderProps): React.JSX.Element {
  return (
    <div className='flex items-center justify-between bg-[#1565c0] border-b-2 border-[#1565c0] px-3 py-2 mb-3'>
      <span className='font-semibold text-sm text-white'>{title}</span>
      <div className='flex gap-1'>
        <button
          onClick={onPrevClick}
          className='w-6 h-6 flex items-center justify-center border border-gray-300 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors text-white text-xs rounded-sm'
          aria-label='Trượt sang trái'
        >
          <LeftOutlined />
        </button>
        <button
          onClick={onNextClick}
          className='w-6 h-6 flex items-center justify-center border border-gray-300 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors text-white text-xs rounded-sm'
          aria-label='Trượt sang phải'
        >
          <RightOutlined />
        </button>
      </div>
    </div>
  )
})

// ─── HERO BANNER ─────────────────────────────────────────────────────────────

function HeroBanner(): React.JSX.Element {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length)
    }, SLIDE_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [isPaused])

  const goTo = useCallback((i: number): void => setCurrentSlide(i), [])

  const slide = SLIDES[currentSlide]

  return (
    <section
      className='relative rounded overflow-hidden mb-5 aspect-[16/5]'
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <img
        src={slide.image}
        alt={slide.imageAlt}
        className='absolute inset-0 w-full h-full object-cover object-center'
      />

      {/* Dots */}
      <div
        className='absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1 z-10'
        role='tablist'
        aria-label='Điều hướng slide'
      >
        {SLIDES.map((_, i) => (
          <button
            key={`slide-dot-${i}`}
            role='tab'
            onClick={() => goTo(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === currentSlide ? 'bg-white w-4' : 'bg-white/40 w-2'
            }`}
            aria-label={`Đi tới slide ${i + 1}`}
            aria-selected={i === currentSlide}
          />
        ))}
      </div>
    </section>
  )
}

// ─── BRAND BANNER ────────────────────────────────────────────────────────────

const BrandBanner = memo(function BrandBanner(): React.JSX.Element {
  return (
    <div className='my-5 rounded overflow-hidden'>
      <img src={HEADER} alt='Công ty Cổ Phần PCCC KILA' className='w-full h-auto block' />
    </div>
  )
})

// ─── NEWS SECTION ─────────────────────────────────────────────────────────────

const NewsSection = memo(function NewsSection(): React.JSX.Element {
  const { data: newsItems = [], isLoading: isLoadingNews, error: newsError } = useGetFeaturedArticlesQuery()

  const handleNewsImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const img = event.target as HTMLImageElement
    img.src =
      'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240"%3E%3Crect fill="%23e5e7eb" width="400" height="240"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%239ca3af" font-size="16"%3EImage not found%3C/text%3E%3C/svg%3E'
  }

  if (isLoadingNews) {
    return (
      <section className='bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden w-full'>
        <div className='border-b-2 border-blue-600 px-4 py-3 sm:px-5 sm:py-4 bg-gradient-to-r from-blue-50 to-white'>
          <h2 className='font-bold text-base sm:text-lg text-gray-900'>Tin tức & Blog</h2>
        </div>
        <div className='p-3 sm:p-4 md:p-5'>
          <div className='flex items-center justify-center py-12'>
            <div className='flex flex-col items-center gap-3'>
              <div className='h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600'></div>
              <p className='text-sm text-gray-500'>Đang tải tin tức...</p>
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (newsError) {
    return (
      <section className='bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden w-full'>
        <div className='border-b-2 border-blue-600 px-4 py-3 sm:px-5 sm:py-4 bg-gradient-to-r from-blue-50 to-white'>
          <h2 className='font-bold text-base sm:text-lg text-gray-900'>Tin tức & Blog</h2>
        </div>
        <div className='p-3 sm:p-4 md:p-5'>
          <div className='flex items-center justify-center py-12'>
            <div className='text-center'>
              <p className='text-sm text-red-500 mb-2'>Không thể tải tin tức</p>
              <p className='text-xs text-gray-500'>Vui lòng thử lại sau</p>
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (newsItems.length === 0) {
    return (
      <section className='bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden w-full'>
        <div className='border-b-2 border-blue-600 px-4 py-3 sm:px-5 sm:py-4 bg-gradient-to-r from-blue-50 to-white'>
          <h2 className='font-bold text-base sm:text-lg text-gray-900'>Tin tức & Blog</h2>
        </div>
        <div className='p-3 sm:p-4 md:p-5'>
          <div className='flex items-center justify-center py-12'>
            <div className='text-center'>
              <p className='text-sm text-gray-500'>Chưa có tin tức nào</p>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className='bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden w-full'>
      <div className='border-b-2 border-blue-600 px-4 py-3 sm:px-5 sm:py-4 bg-gradient-to-r from-blue-50 to-white'>
        <h2 className='font-bold text-base sm:text-lg text-gray-900'>Tin tức & Blog</h2>
      </div>

      <div className='p-3 sm:p-4 md:p-5'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5'>
          {newsItems.map((item, index) => (
            <article
              key={item.id}
              className='group flex flex-col h-full border border-gray-200 rounded-lg overflow-hidden bg-white transition-all duration-300 hover:border-blue-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer'
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className='relative overflow-hidden bg-gray-100 h-40 sm:h-48 flex-shrink-0'>
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  loading='lazy'
                  onError={handleNewsImageError}
                  className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
                />
                <div className='absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300'></div>
              </div>

              <div className='flex flex-col flex-1 p-3 sm:p-4'>
                <h3 className='text-sm sm:text-base font-semibold text-gray-900 leading-snug mb-2 line-clamp-2 transition-colors duration-300 group-hover:text-blue-700'>
                  {item.title}
                </h3>

                <div className='flex items-center gap-2 text-xs text-gray-500 mb-2 flex-shrink-0'>
                  <UserOutlined className='text-[10px] flex-shrink-0' aria-hidden='true' />
                  <span className='truncate'>{item.author}</span>
                </div>

                <p className='text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3 mb-3 flex-1'>
                  {item.excerpt}
                </p>

                <Link
                  to={`/news/${item.slug}`}
                  className='inline-flex items-center gap-1 text-red-600 text-xs sm:text-sm font-medium hover:text-red-700 transition-colors duration-200 group/link'
                  aria-label={`Đọc tiếp bài viết: ${item.title}`}
                >
                  <span>Đọc tiếp</span>
                  <span className='transition-transform duration-300 group-hover/link:translate-x-1'>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
})

const CategoryRow = memo(function CategoryRow({ cat, index }: { cat: CategoryNavItem; index: number }) {
  const [page, setPage] = useState(1)
  const { data, isFetching } = useGetCategoryProductsQuery({ slug: cat.slug, page, limit: 4 })

  const totalPages = data?.totalPages ?? 1

  return (
    <>
      <div className='bg-white rounded border border-gray-200 mb-4 p-3'>
        <SectionHeader
          title={cat.name}
          onPrevClick={() => setPage((p) => (p > 1 ? p - 1 : totalPages))} // vòng về cuối
          onNextClick={() => setPage((p) => (p < totalPages ? p + 1 : 1))} // vòng về đầu
        />
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3'>
          {isFetching ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className='border border-gray-200 rounded p-3 flex flex-col items-center gap-2'>
                <div className='w-full h-32 bg-gray-100 rounded animate-pulse' />
                <div className='w-3/4 h-3 bg-gray-100 rounded animate-pulse' />
                <div className='w-1/3 h-3 bg-gray-100 rounded animate-pulse' />
              </div>
            ))
          ) : data?.data.length ? (
            data.data.map((p) => (
              <ProductCard key={p.id} name={p.title} img={p.image ?? FALLBACK_IMAGE.product} link={p.link} />
            ))
          ) : (
            <p className='text-xs text-gray-400 col-span-4 py-4 text-center'>Chưa có sản phẩm</p>
          )}
        </div>
      </div>

      {index === 0 && <BrandBanner />}
    </>
  )
})

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────

export default function HomePage(): React.JSX.Element {
  const { data: categories = [], isLoading: isLoadingCategories } = useGetAllCategoriesQuery()

  return (
    <div className='min-h-screen bg-gray-100 font-sans pt-4'>
      {/* Top info bar */}
      <div className='bg-white border-b border-gray-200 overflow-x-auto'>
        <div className='min-w-max sm:min-w-full max-w-6xl mx-auto px-2 sm:px-4 grid grid-cols-2 sm:grid-cols-4 divide-x divide-gray-200'>
          {TOP_BAR.map((item, i) => (
            <div key={`topbar-${i}`} className='flex items-center justify-center gap-3 py-3 px-3 sm:px-4'>
              <span
                className={`text-2xl flex-shrink-0 ${item.highlight ? 'text-red-500' : 'text-blue-600'}`}
                aria-hidden='true'
              >
                {item.icon}
              </span>
              <div className='min-w-0'>
                <p className='text-sm font-bold text-gray-800 leading-tight truncate'>{item.title}</p>
                <p
                  className={`text-xs leading-tight truncate ${item.highlight ? 'text-red-500 font-semibold' : 'text-gray-500'}`}
                >
                  {item.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <PageLayout
        sidebarSlot={
          <>
            <CategoryMenu categories={categories} isLoading={isLoadingCategories} />
            <HotProductsSection />
            <SupportSection />
          </>
        }
        children={
          <main className='flex-1 w-full lg:min-w-0'>
            <HeroBanner />

            {categories.map((cat, index) => (
              <CategoryRow key={cat.id} cat={cat} index={index} />
            ))}
            <div className='flex flex-col gap-4 lg:hidden'>
              <HotProductsSection />
              <SupportSection />
            </div>
          </main>
        }
      />

      {/* News Section */}
      <div className='max-w-7xl mx-auto px-2 sm:px-4 py-4'>
        <NewsSection />
      </div>
    </div>
  )
}
