import ContactSection from '@/components/ContactSection'
import { Row, Col, Button } from 'antd'

import { ReactNode } from 'react'

interface ContactItem {
  title: string
  icon: string
  content: ReactNode
}

interface PhoneItem {
  name: string
  phone: string
}

interface Department {
  title: string
  icon: string
  email: string
  phones: PhoneItem[]
}

const contactItems: ContactItem[] = [
  {
    title: 'Địa chỉ Email',
    icon: 'https://hevtech.vn/uploads/images/common/mail-fill.png',
    content: (
      <a href='#' className='hover:text-blue-500'>
        info@hevtech.vn
      </a>
    ),
  },
  {
    title: 'Địa chỉ',
    icon: 'https://hevtech.vn/uploads/images/common/map-pin-2-fill.png',
    content: <p>261 Khuất Duy Tiến - Thanh Xuân - Hà Nội</p>,
  },
  {
    title: 'Hotline',
    icon: 'https://hevtech.vn/uploads/images/common/phone-fill.png',
    content: (
      <a href='#' className='hover:text-blue-500'>
        (+84) 82.5555.662
      </a>
    ),
  },
]

const departments: Department[] = [
  {
    title: 'Bộ phận kinh doanh',
    icon: 'https://hevtech.vn/uploads/images/common/icon-phone.png',
    email: 'sales@hevtech.vn',
    phones: [
      { name: 'Mr. Hà', phone: '082.5555.662' },
      { name: 'Mr. Đăng', phone: '0969.839.640' },
      { name: 'Mr. Đức', phone: '0988.711.138' },
    ],
  },
  {
    title: 'Hỗ trợ kỹ thuật',
    icon: 'https://hevtech.vn/uploads/images/common/icon-chat.png',
    email: 'technical@hevtech.vn',
    phones: [
      { name: 'Mr. A', phone: 'xxxx.xxx.xxx' },
      { name: 'Mr. B', phone: 'xxxx.xxx.xxx' },
    ],
  },
]

const Contact = () => {
  const contactInfoRender = () => {
    return (
      <section className='max-w-[1050px] mx-auto px-4 py-6'>
        <Row gutter={[24, 24]}>
          {contactItems.map((item, index) => (
            <Col xs={24} md={8} key={index}>
              <div className='text-center flex flex-col items-center gap-3'>
                {/* ICON */}
                <img src={item.icon} alt={item.title} className='w-10 h-10 object-contain' />

                {/* TITLE */}
                <h3 className='text-red-700 text-lg font-medium'>{item.title}</h3>

                {/* CONTENT */}
                <div className='text-gray-800 text-sm leading-relaxed'>{item.content}</div>
              </div>
            </Col>
          ))}
        </Row>
      </section>
    )
  }
  const departmentInfoRender = () => {
    return (
      <section className='bg-gray-100 py-10'>
        <div className='max-w-[1080px] mx-auto px-4'>
          <Row gutter={[32, 32]}>
            {departments.map((dept, index) => (
              <Col xs={24} md={12} key={index}>
                <div className='text-center flex flex-col items-center gap-4'>
                  {/* ICON */}
                  <img src={dept.icon} alt={dept.title} className='w-16 h-16 object-contain' />

                  {/* TITLE */}
                  <h2 className='text-red-700 text-xl font-medium'>{dept.title}</h2>

                  {/* EMAIL BUTTON */}
                  <a href={`mailto:${dept.email}`} className='w-full'>
                    <Button type='primary' danger block size='large'>
                      Mail: {dept.email}
                    </Button>
                  </a>

                  {/* PHONE LIST */}
                  <div className='w-full flex flex-col gap-2'>
                    {dept.phones.map((p, i) => (
                      <a key={i} href={`tel:${p.phone}`}>
                        <Button block size='large' className='!bg-[#2d2f84] !text-white'>
                          {p.name}: {p.phone}
                        </Button>
                      </a>
                    ))}
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </section>
    )
  }

  return (
    <>
      {contactInfoRender()}
      {departmentInfoRender()}
      <ContactSection />
    </>
  )
}

export default Contact
