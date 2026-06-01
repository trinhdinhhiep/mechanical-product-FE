import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { DownOutlined, MenuOutlined, CloseOutlined } from '@ant-design/icons'
import { ROUTES } from '@/utils/routes'
import { useGetAllCategoriesQuery } from '@/services/productsApi'
import SearchBox from '@/components/SearchBox'

interface MenuItem {
  id: number
  label: string
  href: string
  active?: boolean
  children?: MenuNode[]
  mega?: boolean
}

interface MenuChild {
  key: string
  title: string
  slug: string
}

interface MenuNode {
  key: string
  title: string
  slug: string
  children: MenuChild[]
}

const menuItems: MenuItem[] = [
  { id: 1, label: 'TRANG CHỦ', href: ROUTES.home, active: true },
  { id: 2, label: 'GIỚI THIỆU', href: ROUTES.introduction },
  { id: 3, label: 'SẢN PHẨM', href: ROUTES.products.index, children: [], mega: true },
  { id: 4, label: 'THƯ VIỆN KỸ THUẬT 2D, 3D', href: ROUTES.techLib },
  { id: 5, label: 'TIN TỨC', href: ROUTES.news.index },
  { id: 6, label: 'LIÊN HỆ', href: ROUTES.contact },
]

const Navbar = () => {
  const { data: categoriesData = [] } = useGetAllCategoriesQuery()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMobileMenu, setOpenMobileMenu] = useState<number | null>(null)

  const toggleMobileMenu = (id: number) => {
    setOpenMobileMenu(openMobileMenu === id ? null : id)
  }

  const productMenu: MenuNode[] = categoriesData.map((cat) => ({
    key: cat.slug,
    title: cat.name,
    slug: cat.slug,
    children: cat.products.map((p) => ({
      key: p.slug,
      title: p.title,
      slug: p.slug,
    })),
  }))

  const dynamicMenuItems = menuItems.map((item) => (item.id === 3 ? { ...item, children: productMenu } : item))

  return (
    <>
      {/* ===== DESKTOP NAVBAR ===== */}
      <div className='w-full bg-white shadow-sm'>
        {/* Desktop */}
        <div className='hidden lg:block'>
          <div className='max-w-7xl mx-auto px-4'>
            <div className='flex items-center justify-between h-12'>
              {/* Menu items */}
              <nav className='flex items-center gap-1 flex-1 justify-center'>
                {dynamicMenuItems.map((item, index) => {
                  const isActive =
                    item.href === '/' ? location.pathname === item.href : location.pathname.startsWith(item.href)
                  return (
                    <div key={index} className='flex items-center'>
                      {item.mega ? (
                        <div className='relative group'>
                          <Link
                            to={item.href}
                            className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold tracking-wide transition-colors
                              ${isActive ? 'text-red-600' : 'text-gray-700 hover:text-red-600'}`}
                          >
                            {item.label}
                            <DownOutlined className='text-[10px] opacity-60' />
                          </Link>
                          {/* Mega dropdown */}
                          <div
                            className='absolute top-full left-0 bg-white shadow-lg border-t-2 border-red-600 p-5
                            opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 min-w-[280px]'
                          >
                            <div className='flex flex-col gap-4'>
                              {item.children?.map((col: MenuNode, i: number) => (
                                <div key={i}>
                                  <Link
                                    to={ROUTES.products.category(col.slug)}
                                    className={`block text-xs font-bold uppercase tracking-wider mb-2 transition-colors
                                      ${
                                        location.pathname.startsWith(ROUTES.products.category(col.slug))
                                          ? 'text-red-600'
                                          : 'text-gray-800 hover:text-red-600'
                                      }`}
                                  >
                                    {col.title}
                                  </Link>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <Link
                          to={item.href}
                          className={`px-3 py-2 text-sm font-semibold tracking-wide transition-colors
                            ${isActive ? 'text-red-600' : 'text-gray-700 hover:text-red-600'}`}
                        >
                          {item.label}
                        </Link>
                      )}
                      {index !== dynamicMenuItems.length - 1 && (
                        <span className='text-gray-300 text-xs select-none'>|</span>
                      )}
                    </div>
                  )
                })}
              </nav>

              {/* Search */}
              <div className='flex-shrink-0'>
                <SearchBox size='small' />
              </div>
            </div>
          </div>
        </div>

        {/* ===== MOBILE TOPBAR ===== */}
        {!mobileOpen && (
          <div className='flex lg:hidden items-center justify-between px-4 h-12 max-w-7xl mx-auto'>
            <Link to='/' className='text-red-600 font-bold text-base tracking-wide'>
              PCCC KILA
            </Link>
            <button
              className='text-gray-700 hover:text-red-600 transition-colors'
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label='Toggle menu'
            >
              <MenuOutlined style={{ fontSize: 20 }} />
            </button>
          </div>
        )}
      </div>

      {/* ===== MOBILE DRAWER ===== */}
      {mobileOpen && <div className='fixed inset-0 bg-black/50 z-40 lg:hidden' onClick={() => setMobileOpen(false)} />}

      <div
        className={`fixed top-0 left-0 h-full w-72 max-w-[85vw] bg-white z-50 lg:hidden
          transform transition-transform duration-300 ease-in-out overflow-y-auto shadow-xl
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* Header drawer */}
        <div className='flex items-center justify-between px-4 h-12 border-b-2 border-red-600'>
          <span className='text-red-600 font-bold tracking-wide'>PCCC KILA</span>
          <button className='text-gray-500 hover:text-red-600 transition-colors' onClick={() => setMobileOpen(false)}>
            <CloseOutlined style={{ fontSize: 18 }} />
          </button>
        </div>

        {/* Search */}
        <div className='px-4 py-3 border-b border-gray-200'>
          <SearchBox size='middle' onNavigate={() => setMobileOpen(false)} />
        </div>

        {/* Menu items */}
        <nav className='py-2'>
          {dynamicMenuItems.map((item) => {
            const isActive =
              item.href === '/' ? location.pathname === item.href : location.pathname.startsWith(item.href)
            return (
              <div key={item.id}>
                {item.mega ? (
                  <>
                    <div className='flex items-center w-full'>
                      <Link
                        to={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex-1 px-4 py-3 text-sm font-semibold transition-colors
                          ${isActive ? 'text-red-600' : 'text-gray-700 hover:text-red-600'}`}
                      >
                        {item.label}
                      </Link>
                      <button
                        onClick={() => toggleMobileMenu(item.id)}
                        className='px-4 py-3 text-gray-400 hover:text-red-600 transition-colors'
                      >
                        <DownOutlined
                          className={`text-xs transition-transform duration-200 ${openMobileMenu === item.id ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </div>

                    {openMobileMenu === item.id && (
                      <div className='bg-gray-50 px-4 pb-2 border-y border-gray-100'>
                        <div className='max-h-[300px] overflow-y-auto'>
                          {item.children?.map((col: MenuNode, i: number) => (
                            <div key={i} className='mt-3'>
                              <Link
                                to={ROUTES.products.category(col.slug)}
                                onClick={() => setMobileOpen(false)}
                                className={`block text-xs font-bold uppercase tracking-wider mb-1
                                  ${
                                    location.pathname.startsWith(ROUTES.products.category(col.slug))
                                      ? 'text-red-600'
                                      : 'text-gray-500 hover:text-red-600'
                                  }`}
                              >
                                {col.title}
                              </Link>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={item.href}
                    className={`block px-4 py-3 text-sm font-semibold transition-colors border-b border-gray-100
                      ${isActive ? 'text-red-600' : 'text-gray-700 hover:text-red-600'}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            )
          })}
        </nav>
      </div>
    </>
  )
}

export default Navbar
