import HEADER from '@/assets/Header/header.png'
import { Link } from 'react-router-dom'

const MainHeader = () => {
  return (
    <header className='w-full bg-white'>
      <Link to='/'>
        <img src={HEADER} alt='Logo công ty' className='max-w-7xl mx-auto px-4 object-cover' />
      </Link>
    </header>
  )
}

export default MainHeader
