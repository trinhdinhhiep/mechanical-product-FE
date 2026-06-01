import { useEffect, useRef, useState } from 'react'
import { Outlet } from 'react-router-dom'
import MainHeader from '@/components/MainHeader'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/commons/ScrollToTop'
import { Breadcrumb } from '@/components/Breadcrumb'

export const MainLayout = () => {
  const [isSticky, setIsSticky] = useState(false)
  const navbarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsSticky(!entry.isIntersecting), {
      threshold: 0,
      rootMargin: '0px',
    })

    if (navbarRef.current) observer.observe(navbarRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className='layout'>
      <ScrollToTop />
      <div className='header'>
        <MainHeader />
        <div ref={navbarRef}>
          {isSticky && <div style={{ height: navbarRef.current?.offsetHeight }} />}
          <div className={isSticky ? 'fixed top-0 left-0 w-full z-50 shadow-md' : ''}>
            <Navbar />
          </div>
        </div>
      </div>

      <div className='main'>
        <Breadcrumb />
        <Outlet />
      </div>

      <div className='footer'>
        <Footer />
      </div>
    </div>
  )
}

export default MainLayout
