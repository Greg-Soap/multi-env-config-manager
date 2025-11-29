import { Outlet } from 'react-router-dom'
import Header from './header'
import Footer from './footer'

export default function IndexLayout() {
  return (
    <div className='flex flex-col min-h-screen'>
      <Header />
      <main className='flex-1 w-full'>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
