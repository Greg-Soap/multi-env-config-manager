import { Link } from 'react-router-dom'
import { SEO } from '@/components/seo'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { getRoutePath } from '@/config/get-route-path'
import { Settings } from 'lucide-react'

export default function HomePage() {
  return (
    <>
      <SEO title='Dashboard' description='Admin dashboard' />
      <div>
        <div className='mb-8'>
          <h1 className='text-3xl font-bold text-gray-900 mb-2'>Dashboard</h1>
          <p className='text-gray-600'>Manage your application configurations</p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          <Card className='p-6 hover:shadow-md transition-shadow'>
            <div className='flex items-center space-x-4 mb-4'>
              <div className='p-3 bg-blue-100 rounded-lg'>
                <Settings className='w-6 h-6 text-blue-600' />
              </div>
              <div>
                <h3 className='text-lg font-semibold text-gray-900'>Configurations</h3>
                <p className='text-sm text-gray-500'>Manage config values</p>
              </div>
            </div>
            <p className='text-gray-600 text-sm mb-4'>
              Create, update, and delete configuration values that control application behavior.
            </p>
            <Link to={getRoutePath('configs')}>
              <Button className='w-full'>Manage Configs</Button>
            </Link>
          </Card>
        </div>
      </div>
    </>
  )
}
