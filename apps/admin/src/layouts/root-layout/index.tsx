import { Outlet, useLocation } from 'react-router-dom'
import Header from './header'

export default function IndexLayout() {
  const location = useLocation()
  const isLoginPage = location.pathname === '/login'

  if (isLoginPage) {
    return (
      <div className='min-h-screen bg-gray-50'>
        <Outlet />
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gray-50'>
      <Header />
      <main className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        <Outlet />
      </main>
    </div>
  )
}
