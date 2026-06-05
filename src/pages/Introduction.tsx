import { Button } from 'antd'
import { Link } from 'react-router-dom'
import ANHBIA1 from '@/assets/Home/bia1.png'

const Introduction = () => {
  const bannerRender = () => {
    return (
      <section className='relative w-full min-h-[500px] flex items-center py-8 text-gray-100 bg-gray-600 overflow-hidden'>
        <div
          className='absolute inset-0 bg-cover bg-no-repeat bg-[position:52%_69%]'
          style={{ backgroundImage: `url("${ANHBIA1}")` }}
        >
          <div className='absolute inset-0 bg-black/25' />
        </div>
      </section>
    )
  }

  const introSectionRender = () => {
    return (
      <section className='relative py-8 bg-gray-100'>
        <div className='relative z-10 max-w-7xl mx-auto px-2 sm:px-4 flex flex-col gap-10'>
          {/* VIDEO */}
          <div className='w-full aspect-video relative overflow-hidden rounded shadow'>
            <iframe
              className='absolute inset-0 w-full h-full'
              src='https://www.youtube.com/embed/O2dD_UeFFqQ'
              title='KILA PCCC video'
              allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
              allowFullScreen
            />
          </div>

          {/* INTRO KILA — card nổi bật với border trái đỏ */}
          <div className='bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden'>
            <div className='border-b-2 border-red-600 px-5 py-3 bg-red-50'>
              <h2 className='font-bold text-base text-gray-900'>Giới thiệu PCCC KILA</h2>
            </div>
            <div className='p-5 flex flex-col gap-4'>
              <p className='text-gray-700 text-sm leading-relaxed'>
                <span className='font-semibold text-gray-900'>Công ty CP PCCC KILA</span> là đơn vị tiên phong trong
                lĩnh vực thi công và cung cấp giải pháp phòng cháy chữa cháy thế hệ mới tại Việt Nam, nổi bật với công
                nghệ <span className='font-semibold text-red-700'>ống PCCC không hàn nhiệt hiện đại</span>. Đây được xem
                là bước tiến vượt bậc, thay thế dần phương pháp hàn truyền thống nhờ khả năng thi công nhanh, độ bền cao
                và tính thẩm mỹ vượt trội.
              </p>
              <p className='text-gray-700 text-sm leading-relaxed'>
                KILA chính thức trở thành nhà phân phối các sản phẩm PCCC của{' '}
                <span className='font-semibold text-gray-900'>
                  83MEC – thương hiệu thuộc Nhà máy Z183 (Bộ Quốc phòng)
                </span>
                , đánh dấu bước tiến quan trọng trong chiến lược mở rộng hệ sinh thái giải pháp PCCC toàn diện tại Việt
                Nam.
              </p>
            </div>
          </div>

          {/* ẢNH HỢP TÁC */}
          <div className='w-full overflow-hidden rounded-lg shadow-sm border border-gray-200'>
            <img src={ANHBIA1} alt='KILA hợp tác với 83MEC' className='w-full object-cover max-h-[420px]' />
            <p className='text-center text-xs text-gray-500 py-2 bg-white italic'>KILA hợp tác với 83MEC</p>
          </div>

          {/* GIỚI THIỆU 83MEC */}
          <div className='bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden'>
            <div className='border-b-2 border-blue-600 px-5 py-3 bg-blue-50'>
              <h2 className='font-bold text-base text-gray-900'>Về 83MEC – Nhà máy Z183 (Bộ Quốc phòng)</h2>
            </div>
            <div className='p-5'>
              <p className='text-gray-700 text-sm leading-relaxed mb-5'>
                <span className='font-semibold text-gray-900'>83MEC</span> là thương hiệu trực thuộc Nhà máy Z183 – Bộ
                Quốc phòng, đơn vị có hơn <span className='font-semibold'>45 năm kinh nghiệm</span> trong lĩnh vực cơ
                khí chính xác, thiết bị công nghiệp và sản xuất thiết bị phòng cháy chữa cháy.
              </p>

              {/* Stat cards */}
              <div className='grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5'>
                {[
                  { value: '45+', label: 'Năm kinh nghiệm' },
                  { value: '178ha', label: 'Quy mô nhà máy' },
                  { value: '800+', label: 'Kỹ sư & chuyên gia' },
                ].map((stat) => (
                  <div key={stat.label} className='bg-blue-50 border border-blue-100 rounded-lg p-4 text-center'>
                    <p className='text-2xl font-bold text-blue-700'>{stat.value}</p>
                    <p className='text-xs text-blue-500 mt-1'>{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Tiêu chuẩn ISO */}
              <div className='mb-6'>
                <p className='text-xs font-semibold text-gray-500 uppercase tracking-wide mb-4'>Tiêu chuẩn sản xuất:</p>
                <div className='flex gap-2 flex-wrap'>
                  {['ISO 9001:2015', 'ISO 14001:2015'].map((iso) => (
                    <span
                      key={iso}
                      className='inline-flex items-center gap-1 bg-green-50 border border-green-200 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full'
                    >
                      <span className='text-green-500'>✓</span> {iso}
                    </span>
                  ))}
                </div>
              </div>

              {/* Cam kết chất lượng */}
              <div>
                <p className='text-xs font-semibold text-gray-500 uppercase tracking-wide mb-4'>
                  Sản phẩm của 83MEC đáp ứng yêu cầu khắt khe về:
                </p>
                <div className='grid grid-cols-2 sm:grid-cols-4 gap-2'>
                  {[
                    { icon: '🏅', label: 'Chất lượng' },
                    { icon: '🔩', label: 'Độ bền' },
                    { icon: '🛡️', label: 'An toàn kỹ thuật' },
                    { icon: '📋', label: 'Chuẩn kiểm định PCCC' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className='flex flex-col items-center gap-1.5 bg-blue-50 border border-blue-100 rounded-lg px-3 py-3'
                    >
                      <span className='text-xl'>{item.icon}</span>
                      <span className='text-xs text-blue-800 font-semibold text-center leading-tight'>
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ẢNH MINH HỌA 83MEC */}
          <div className='w-full overflow-hidden rounded-lg shadow-sm border border-gray-200'>
            <img src={ANHBIA1} alt='83MEC – Nhà máy Z183' className='w-full object-cover max-h-[420px]' />
          </div>

          {/* KILA TIÊN PHONG — card với checklist grid */}
          <div className='bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden'>
            <div className='border-b-2 border-red-600 px-5 py-3 bg-red-50'>
              <h2 className='font-bold text-base text-gray-900'>KILA – Tiên Phong Giải Pháp PCCC Thế Hệ Mới</h2>
            </div>
            <div className='p-5'>
              <p className='text-gray-700 text-sm leading-relaxed mb-5'>
                Việc trở thành nhà phân phối chính thức của 83MEC tiếp tục khẳng định năng lực và uy tín của KILA. KILA
                không ngừng mở rộng hệ sinh thái sản phẩm và công nghệ nhằm mang đến cho khách hàng:
              </p>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                {[
                  'Giải pháp PCCC toàn diện',
                  'Thiết bị chất lượng cao',
                  'Công nghệ hiện đại',
                  'Thi công đạt chuẩn kiểm định',
                  'Tối ưu chi phí & vận hành lâu dài',
                ].map((item) => (
                  <div
                    key={item}
                    className='flex items-center gap-3 bg-red-50 border border-red-100 rounded-lg px-4 py-3'
                  >
                    <span className='text-red-500 font-bold text-base flex-shrink-0'>✓</span>
                    <span className='text-sm text-gray-800 font-medium'>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FOOTER INFO + CTA */}
          <div className='bg-white rounded-lg border border-gray-200 shadow-sm p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
            <div className='text-sm space-y-1 text-gray-700'>
              <p className='font-bold text-base text-gray-900'>CÔNG TY CP PCCC KILA</p>
              <p>🏢 261 Khuất Duy Tiến, Phường Thanh Xuân, Hà Nội</p>
              <p>
                ☎ Hotline: <span className='font-semibold text-red-600'>082.5555.662</span>
              </p>
            </div>
            <Link to='/contact'>
              <Button
                type='primary'
                size='large'
                className='!bg-red-700 hover:!bg-red-800 !border-none uppercase font-semibold w-full sm:w-auto'
              >
                Liên hệ ngay
              </Button>
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      {bannerRender()}
      {introSectionRender()}
    </>
  )
}

export default Introduction
