import { SEO } from '@/components/seo'
import { useConfigs, useConfigEnabled } from '@/hooks/use-config'
import type { ConfigKey } from '@multi-env-config/config-sdk'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ShowIf } from '@/components/reusable/show-if'
import { ArrowRight, Star, CheckCircle2 } from 'lucide-react'
import { features, plans, testimonials, howItWorksSteps } from './data/landing-page-data'

export default function HomePage() {
  const { configs, loading } = useConfigs()
  const isPricingEnabled = useConfigEnabled('app.pricing.enabled')

  return (
    <>
      <SEO title='CloudSync Pro - Secure Cloud Storage & Sync' description='Store, sync, and share your files securely with CloudSync Pro. Enterprise-grade security with unlimited storage.' />
      
      {/* Hero Section */}
      <section className='relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 min-h-screen flex items-center'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8 py-20'>
          <div className='max-w-4xl mx-auto text-center'>
            <Badge className='mb-4' variant='secondary'>
              Trusted by 100,000+ users worldwide
            </Badge>
            <h1 className='text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>
              Your Files, Everywhere You Go
            </h1>
            <p className='text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto'>
              Secure cloud storage with real-time synchronization. Access your files from any device, anywhere in the world.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Button size='lg' className='text-lg px-8'>
                Start Free Trial
                <ArrowRight className='ml-2 h-5 w-5' />
              </Button>
              <Button size='lg' variant='outline' className='text-lg px-8'>
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className='py-20 bg-background'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl font-bold mb-4'>Everything You Need</h2>
            <p className='text-xl text-muted-foreground max-w-2xl mx-auto'>
              Powerful features designed to make file management simple and secure
            </p>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className='p-6 hover:shadow-lg transition-shadow'>
                  <div className='flex items-center gap-4 mb-4'>
                    <div className='p-3 rounded-lg bg-primary/10'>
                      <Icon className='h-6 w-6 text-primary' />
                    </div>
                    <h3 className='text-xl font-semibold'>{feature.title}</h3>
                  </div>
                  <p className='text-muted-foreground'>{feature.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className='py-20 bg-muted/30'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl font-bold mb-4'>How It Works</h2>
            <p className='text-xl text-muted-foreground max-w-2xl mx-auto'>
              Get started in minutes with our simple three-step process
            </p>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto'>
            {howItWorksSteps.map((item, index) => (
              <div key={index} className='text-center'>
                <div className='w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4'>
                  {item.step}
                </div>
                <h3 className='text-xl font-semibold mb-2'>{item.title}</h3>
                <p className='text-muted-foreground'>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <ShowIf condition={isPricingEnabled}>
        <section className='py-20 bg-background'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl font-bold mb-4'>Simple, Transparent Pricing</h2>
            <p className='text-xl text-muted-foreground max-w-2xl mx-auto'>
              Choose the plan that works best for you. All plans include a 14-day free trial.
            </p>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto'>
            {plans.map((plan, index) => (
              <Card 
                key={index} 
                className={`p-8 relative ${plan.popular ? 'border-primary border-2 shadow-lg' : ''}`}
              >
                {plan.popular && (
                  <Badge className='absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2'>
                    Most Popular
                  </Badge>
                )}
                <div className='text-center mb-6'>
                  <h3 className='text-2xl font-bold mb-2'>{plan.name}</h3>
                  <div className='flex items-baseline justify-center gap-1'>
                    <span className='text-4xl font-bold'>{plan.price}</span>
                    <span className='text-muted-foreground'>{plan.period}</span>
                  </div>
                </div>
                <ul className='space-y-3 mb-6'>
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className='flex items-center gap-2'>
                      <CheckCircle2 className='h-5 w-5 text-primary flex-shrink-0' />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className='w-full' 
                  variant={plan.popular ? 'default' : 'outline'}
                  size='lg'
                >
                  Get Started
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      </ShowIf>

      {/* Testimonials Section */}
      <section className='py-20 bg-muted/30'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl font-bold mb-4'>What Our Customers Say</h2>
            <p className='text-xl text-muted-foreground max-w-2xl mx-auto'>
              Join thousands of satisfied users who trust CloudSync Pro
            </p>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto'>
            {testimonials.map((testimonial, index) => (
              <Card key={index} className='p-6'>
                <div className='flex gap-1 mb-4'>
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className='h-5 w-5 fill-primary text-primary' />
                  ))}
                </div>
                <p className='text-muted-foreground mb-4 italic'>&quot;{testimonial.content}&quot;</p>
                <div>
                  <p className='font-semibold'>{testimonial.name}</p>
                  <p className='text-sm text-muted-foreground'>{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Active Configurations Section */}
      <ShowIf condition={configs.length > 0}>
        <section className='py-20 bg-background'>
          <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl font-bold mb-4'>Live Configuration</h2>
              <p className='text-xl text-muted-foreground max-w-2xl mx-auto'>
                Real-time configuration values managed by the admin panel
              </p>
            </div>
            <ShowIf 
              condition={!loading}
              fallback={<div className='text-center py-8'>Loading configurations...</div>}
            >
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto'>
                {configs.map((config) => (
                  <Card key={config.key} className='p-4'>
                    <div className='flex justify-between items-start mb-2'>
                      <h3 className='font-mono font-semibold text-lg'>{config.key}</h3>
                      <ShowIf condition={!!config.environment}>
                        <Badge variant='outline'>{config.environment}</Badge>
                      </ShowIf>
                    </div>
                    <p className='text-muted-foreground text-sm mb-2 font-mono'>
                      {typeof config.value === 'object'
                        ? JSON.stringify(config.value, null, 2)
                        : String(config.value)}
                    </p>
                    <ShowIf condition={!!config.description}>
                      <p className='text-xs text-muted-foreground'>{config.description}</p>
                    </ShowIf>
                  </Card>
                ))}
              </div>
            </ShowIf>
          </div>
        </section>
      </ShowIf>

      {/* CTA Section */}
      <section className='py-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='max-w-3xl mx-auto text-center'>
            <h2 className='text-4xl font-bold mb-4'>Ready to Get Started?</h2>
            <p className='text-xl mb-8 opacity-90'>
              Join thousands of users who trust CloudSync Pro for their file storage and synchronization needs.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Button size='lg' variant='secondary' className='text-lg px-8'>
                Start Free Trial
                <ArrowRight className='ml-2 h-5 w-5' />
              </Button>
              <Button size='lg' variant='outline' className='text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary'>
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
