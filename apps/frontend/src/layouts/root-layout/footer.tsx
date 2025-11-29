import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { getRoutePath } from '@/config/get-route-path'

export default function Footer() {
  return (
    <footer className='w-full bg-muted/50 border-t'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-8'>
          <div className='col-span-1 md:col-span-2'>
            <h1 className='text-2xl font-bold text-foreground mb-2'>CloudSync Pro</h1>
            <p className='text-sm text-muted-foreground max-w-md'>
              Secure cloud storage with real-time synchronization. Your files, everywhere you go.
            </p>
          </div>

          <div className='col-span-1'>
            <h3 className='text-sm font-semibold text-foreground uppercase tracking-wider mb-4'>
              Navigation
            </h3>
            <FooterLinks />
          </div>

          <div className='col-span-1'>
            <h3 className='text-sm font-semibold text-foreground uppercase tracking-wider mb-4'>
              Newsletter
            </h3>
            <NewsletterForm />
          </div>
        </div>

        <div className='mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4'>
          <p className='text-sm text-muted-foreground'>
            &copy; {new Date().getFullYear()} CloudSync Pro. All rights reserved.
          </p>
          <div className='flex gap-6'>
            <Link
              to={getRoutePath('about')}
              className='text-sm text-muted-foreground hover:text-foreground transition-colors'>
              About
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function NewsletterForm() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // Implement newsletter logic or leave as placeholder
  }

  return (
    <form onSubmit={handleSubmit} className='space-y-4'>
      <p className='text-sm text-muted-foreground'>Stay updated with our latest news and updates.</p>
      <div className='flex flex-col sm:flex-row gap-2'>
        <Input
          placeholder='Enter your email'
          type='email'
          required
        />
        <Button
          type='submit'>
          Subscribe
        </Button>
      </div>
    </form>
  )
}

function FooterLinks() {
  return (
    <ul className='space-y-3'>
      {footerLinks.map((section) => (
        <li key={section.title}>
          <Link
            to={section.href}
            className='text-sm text-muted-foreground hover:text-foreground transition-colors duration-200'>
            {section.title}
          </Link>
        </li>
      ))}
    </ul>
  )
}

const footerLinks = [
  { title: 'Home', href: getRoutePath('home') },
  { title: 'About', href: getRoutePath('about') },
]
