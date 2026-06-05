import ContactSection from '@/components/ContactSection'
import { Button, Row, Col, Table } from 'antd'
import { ColumnsType } from 'antd/es/table'

interface DrawingItem {
  key: string
  name: string
  link: string
}

const dataSource: DrawingItem[] = [
  {
    key: '1',
    name: 'Trụ cứu hỏa, trụ nước chữa cháy 3 cửa D100',
    link: '#',
  },
  {
    key: '2',
    name: 'Họng tiếp nước 2 cửa',
    link: '#',
  },
  {
    key: '3',
    name: 'Van góc chữa cháy D50',
    link: '#',
  },
  {
    key: '4',
    name: 'Van góc chữa cháy D65',
    link: '#',
  },
  {
    key: '5',
    name: 'Bình chữa cháy bột ABC 4kg',
    link: '#',
  },
  {
    key: '6',
    name: 'Bình chữa cháy bột ABC 8kg',
    link: '#',
  },
  {
    key: '7',
    name: 'Bình chữa cháy tự động bột ABC 6kg',
    link: '#',
  },
  {
    key: '8',
    name: 'Bình chữa cháy tự động bột ABC 8kg',
    link: '#',
  },
]

const columns: ColumnsType<DrawingItem> = [
  {
    title: 'Bản vẽ kỹ thuật',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Tải về',
    key: 'download',
    render: (_, record) => (
      <a href={record.link} target='_blank'>
        <Button type='primary' danger>
          Download
        </Button>
      </a>
    ),
  },
]

const TechLib = () => {
  const technicalDrawingsRender = () => {
    return (
      <div className='max-w-[1800px] mx-auto p-5'>
        <Row gutter={[48, 24]} align='stretch'>
          {/* LEFT IMAGE */}
          <Col xs={24} md={15}>
            <a href='#'>
              <img
                src='https://hevtech.vn/uploads/images/common/ban-ve-thiet-ke-san-pham.jpg'
                alt='Bản vẽ kỹ thuật'
                className='w-full rounded-lg shadow hover:scale-105 transition'
              />
            </a>
          </Col>

          {/* RIGHT TABLE */}
          <Col xs={24} md={9}>
            <Table dataSource={dataSource} columns={columns} pagination={false} bordered className='shadow' />
          </Col>
        </Row>
      </div>
    )
  }

  return (
    <>
      {technicalDrawingsRender()}
      <ContactSection />
    </>
  )
}

export default TechLib
