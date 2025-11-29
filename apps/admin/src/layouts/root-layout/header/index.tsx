import { Link, useNavigate } from 'react-router-dom'
import { getRoutePath } from '@/config/get-route-path'
import { Button } from '@/components/ui/button'
import { removeToken } from '@/lib/cookies'

export default function Header() {
  const navigate = useNavigate()

  function handleLogout() {
    removeToken()
    navigate(getRoutePath('login'))
  }

  return (
    <header className='bg-white border-b border-gray-200'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16'>
          <div className='flex items-center space-x-8'>
            <Link to={getRoutePath('home')} className='text-xl font-semibold text-gray-900'>
              Config Manager
            </Link>
            <nav className='flex space-x-4'>
              <Link
                to={getRoutePath('home')}
                className='text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors'
              >
                Dashboard
              </Link>
              <Link
                to={getRoutePath('configs')}
                className='text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors'
              >
                Configurations
              </Link>
            </nav>
          </div>
          <Button variant='outline' size='sm' onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>
    </header>
  )
}
