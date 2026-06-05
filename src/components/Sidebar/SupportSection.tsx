import { SupportItem } from '@/types/pageLayout'
import { MessageOutlined } from '@ant-design/icons'
import { memo } from 'react'

const SUPPORT: readonly SupportItem[] = [
  { id: 'sup-1', name: 'Ms. Hà', phone: ' 082.5555.662', type: 'zalo' },
  { id: 'sup-2', name: 'Mrs. Đăng', phone: '0969.839.640', type: 'zalo' },
  { id: 'sup-3', name: 'Mr. Đức', phone: ' 0988.711.138', type: 'zalo' },
]

const SupportSection = memo(function SupportSection(): React.JSX.Element {
  const getSupportButtonClass = (type: SupportItem['type']): string => {
    const base =
      'flex items-center gap-1 px-3 py-1 rounded text-white text-sm font-medium transition-opacity hover:opacity-90'
    return type === 'zalo' ? `${base} bg-blue-500` : `${base} bg-sky-500`
  }
  return (
    <div>
      <div className='bg-[#1565c0] text-white text-sm font-bold px-3 py-2'>HỖ TRỢ TRỰC TUYẾN</div>
      <div className='border border-gray-200 bg-white divide-y divide-gray-100'>
        {SUPPORT.map((s) => (
          <div key={s.id} className='px-3 py-3'>
            <p className='text-sm text-gray-500 mb-1'>Hỗ trợ bán hàng</p>
            <p className='text-sm font-semibold text-gray-800 mb-1'>
              {s.name}: <span className='text-red-500'>{s.phone}</span>
            </p>
            <button className={getSupportButtonClass(s.type)} aria-label={`Chat với ${s.name} để nhận tư vấn`}>
              <MessageOutlined className='text-[10px]' aria-hidden='true' />
              Chat ngay để nhận tư vấn
            </button>
          </div>
        ))}
      </div>
    </div>
  )
})
export default SupportSection
