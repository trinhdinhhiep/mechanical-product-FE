interface PageLayoutProps {
  sidebarSlot: React.ReactNode // truyền nội dung sidebar tùy từng page
  children: React.ReactNode // main content
}

export function PageLayout({ sidebarSlot, children }: PageLayoutProps) {
  return (
    <div className='max-w-7xl mx-auto px-2 sm:px-4 py-4 flex flex-col lg:flex-row gap-4 items-start'>
      <aside className='hidden lg:flex w-[250px] flex-shrink-0 flex-col gap-4'>{sidebarSlot}</aside>
      <main className='flex-1 w-full lg:min-w-0'>{children}</main>
    </div>
  )
}
