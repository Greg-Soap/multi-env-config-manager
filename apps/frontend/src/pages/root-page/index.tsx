import { SEO } from '@/components/seo'
import { useConfigs } from '@/hooks/use-config'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function HomePage() {
  const { configs, loading } = useConfigs()

  return (
    <>
      <SEO title='Home - Frontend' description='Frontend application home' />
      <div className='container mx-auto p-6'>
        <h1 className='text-3xl font-bold mb-6'>Welcome</h1>
        <p className='text-gray-600 mb-6'>
          This frontend application displays features based on configuration values managed by the admin panel.
        </p>

        <div className='mb-6'>
          <h2 className='text-2xl font-semibold mb-4'>Active Configuration</h2>
          {loading ? (
            <div className='text-center py-8'>Loading configurations...</div>
          ) : configs.length === 0 ? (
            <div className='text-center py-8 text-gray-500'>
              No configurations available. Configure values in the admin panel.
            </div>
          ) : (
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
              {configs.map((config) => (
                <Card key={config.key} className='p-4'>
                  <div className='flex justify-between items-start mb-2'>
                    <h3 className='font-mono font-semibold text-lg'>{config.key}</h3>
                    {config.environment && (
                      <Badge variant='outline'>{config.environment}</Badge>
                    )}
                  </div>
                  <p className='text-gray-600 text-sm mb-2'>
                    {typeof config.value === 'object'
                      ? JSON.stringify(config.value, null, 2)
                      : String(config.value)}
                  </p>
                  {config.description && (
                    <p className='text-xs text-gray-500'>{config.description}</p>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>

        <Card className='p-6 bg-blue-50'>
          <h3 className='font-semibold mb-2'>Real-time Updates</h3>
          <p className='text-sm text-gray-600'>
            Configuration changes made in the admin panel are automatically reflected here via WebSocket.
          </p>
        </Card>
      </div>
    </>
  )
}
