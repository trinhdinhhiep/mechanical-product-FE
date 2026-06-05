import { useCreateContactMutation } from '@/services/contactApi'
import {
  FacebookFilled,
  InstagramFilled,
  TwitterOutlined,
  MailOutlined,
  LinkedinFilled,
  YoutubeFilled,
  PinterestFilled,
} from '@ant-design/icons'
import { message } from 'antd'
import { useState } from 'react'

interface ContactFormValues {
  name: string
  email?: string
  phone: string
  notes: string
}

const socialLinks = [
  { icon: FacebookFilled, href: '#', label: 'Facebook', color: '#3b5998' },
  { icon: InstagramFilled, href: '#', label: 'Instagram', color: '#E1306C' },
  { icon: TwitterOutlined, href: '#', label: 'Twitter', color: '#1DA1F2' },
  { icon: MailOutlined, href: '#', label: 'Email', color: '#000000' },
  { icon: PinterestFilled, href: '#', label: 'Pinterest', color: '#E60023' },
  { icon: LinkedinFilled, href: '#', label: 'LinkedIn', color: '#0077b5' },
  { icon: YoutubeFilled, href: '#', label: 'YouTube', color: '#FF0000' },
]

const ContactSection = () => {
  const [createContact, { isLoading }] = useCreateContactMutation()
  const [formData, setFormData] = useState<ContactFormValues>({
    name: '',
    email: '',
    phone: '',
    notes: '',
  })
  const [errors, setErrors] = useState<Partial<ContactFormValues>>({})

  const validateForm = () => {
    const newErrors: Partial<ContactFormValues> = {}
    if (!formData.name.trim()) newErrors.name = 'Vui lòng nhập họ tên'
    if (!formData.phone.trim()) newErrors.phone = 'Vui lòng nhập số điện thoại'
    if (!formData.notes.trim()) newErrors.notes = 'Vui lòng nhập ghi chú'
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Email không hợp lệ'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof ContactFormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    try {
      await createContact(formData).unwrap()
      message.success('Gửi thông tin thành công!')
      setFormData({ name: '', email: '', phone: '', notes: '' })
    } catch {
      message.error('Có lỗi xảy ra, vui lòng thử lại!')
    }
  }

  return (
    <div className='w-full bg-gradient-to-b from-gray-100 to-gray-50 py-16 px-4'>
      <div className='max-w-7xl mx-auto bg-white rounded-2xl shadow-lg px-2 sm:px-4 py-8'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
          {/* LEFT */}
          <div className='flex flex-col items-center text-center'>
            <h3
              className='text-3xl md:text-4xl font-bold text-red-600 mb-4'
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              LIÊN HỆ VỚI KILA
            </h3>
            <p className='text-black-600 text-sm mb-6'>
              Đội ngũ chuyên viên tư vấn của chúng tôi sẵn sàng hỗ trợ các yêu cầu từ Quý khách hàng
            </p>
            <div className='flex justify-center gap-3 flex-wrap'>
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-flex items-center justify-center w-11 h-11 rounded-full transition-transform hover:scale-110 flex-shrink-0'
                    style={{ backgroundColor: social.color }}
                    aria-label={social.label}
                  >
                    <Icon style={{ fontSize: 18, color: 'white' }} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* RIGHT - FORM */}
          <div>
            <form onSubmit={handleSubmit} className='space-y-5'>
              <div>
                <label htmlFor='name' className='block text-sm font-medium text-gray-800 mb-2'>
                  Họ tên của bạn<span className='text-red-500'>*</span>
                </label>
                <input
                  id='name'
                  name='name'
                  type='text'
                  value={formData.name}
                  onChange={handleChange}
                  placeholder='Nhập họ tên của bạn'
                  className='w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 transition'
                />
                {errors.name && <p className='text-red-500 text-xs mt-1'>{errors.name}</p>}
              </div>

              <div>
                <label htmlFor='email' className='block text-sm font-medium text-gray-800 mb-2'>
                  Email
                </label>
                <input
                  id='email'
                  name='email'
                  type='email'
                  value={formData.email}
                  onChange={handleChange}
                  placeholder='Nhập email của bạn'
                  className='w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 transition'
                />
              </div>

              <div>
                <label htmlFor='phone' className='block text-sm font-medium text-gray-800 mb-2'>
                  Số điện thoại<span className='text-red-500'>*</span>
                </label>
                <input
                  id='phone'
                  name='phone'
                  type='tel'
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder='Nhập số điện thoại của bạn'
                  className='w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 transition'
                />
                {errors.phone && <p className='text-red-500 text-xs mt-1'>{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor='notes' className='block text-sm font-medium text-gray-800 mb-2'>
                  Ghi chú thêm<span className='text-red-500'>*</span>
                </label>
                <textarea
                  id='notes'
                  name='notes'
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder='Bạn cần tư vấn sản phẩm gì'
                  rows={4}
                  className='w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 transition resize-none'
                />
                {errors.notes && <p className='text-red-500 text-xs mt-1'>{errors.notes}</p>}
              </div>

              <button
                type='submit'
                disabled={isLoading}
                className='w-full bg-black text-white font-bold py-3 px-6 rounded-md hover:bg-gray-900 transition mt-8'
              >
                {isLoading ? 'Đang gửi...' : 'GỬI THÔNG TIN LIÊN HỆ'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactSection
