import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import IndexLayout from './layouts/root-layout'
import { routes } from './config/routes'
import { getRoutePath } from './config/get-route-path'
import { getToken } from './lib/cookies'

function RootRedirect() {
  const token = getToken()
  return <Navigate to={token ? getRoutePath('home') : getRoutePath('login')} replace />
}

export default function Application() {
  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route element={<IndexLayout />}>
          {routes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
        </Route>
      </Routes>
    </Router>
  )
}
