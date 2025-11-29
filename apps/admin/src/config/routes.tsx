import { lazy, Suspense } from 'react'
import { getRoutePath } from './get-route-path'
import { LoadingFallback } from '@/components/loading-fallback'
import { AuthGuard } from '@/components/auth-guard'

const HomePage = lazy(() => import('../pages/root-page'))
const LoginPage = lazy(() => import('../pages/login-page'))
const RegisterPage = lazy(() => import('../pages/register-page'))
const ConfigsPage = lazy(() => import('../pages/configs-page'))
const NotFoundPage = lazy(() => import('../pages/not-found'))

export const routes = [
  {
    path: getRoutePath('login'),
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <LoginPage />
      </Suspense>
    ),
  },
  {
    path: getRoutePath('register'),
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <RegisterPage />
      </Suspense>
    ),
  },
  {
    path: getRoutePath('home'),
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <AuthGuard>
          <HomePage />
        </AuthGuard>
      </Suspense>
    ),
  },
  {
    path: getRoutePath('configs'),
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <AuthGuard>
          <ConfigsPage />
        </AuthGuard>
      </Suspense>
    ),
  },
  {
    path: getRoutePath('not_found'),
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <NotFoundPage />
      </Suspense>
    ),
  },
]
