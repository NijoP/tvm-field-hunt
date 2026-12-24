import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Link, Outlet } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { Layout } from './components/Layout'
import { Boundary, Failure, Page } from './components/ui'
import './index.css'
import { DataProvider } from './lib/data'
import { startSync } from './lib/hunt'
import { BusinessesView } from './views/BusinessesView'
import { DecksView, PresentView } from './views/DecksView'
import { HuntView } from './views/HuntView'
import { IndustriesView } from './views/IndustriesView'
import { LogView } from './views/LogView'
import { MapView } from './views/MapView'
import { OverviewView } from './views/OverviewView'
import { PlaybookView } from './views/PlaybookView'
import { PrioritiesView } from './views/PrioritiesView'

function Root() {
  return (
    <Boundary>
      <DataProvider
        fallback={(error, retry) => (
          <div className="mx-auto max-w-lg p-4 pt-16">
            {error ? <Failure message={error} retry={retry} /> : <p role="status" className="text-center">Loading businesses</p>}
          </div>
        )}
      >
        <Outlet />
      </DataProvider>
    </Boundary>
  )
}

const router = createBrowserRouter([
  {
    element: <Root />,
    children: [
      { path: '/present/:slug', element: <PresentView /> },
      {
        element: <Layout />,
        children: [
          { path: '/', element: <OverviewView /> },
          { path: '/hunt', element: <HuntView /> },
          { path: '/log', element: <LogView /> },
          { path: '/businesses/:stopId?', element: <BusinessesView /> },
          { path: '/priorities', element: <PrioritiesView /> },
          { path: '/industries', element: <IndustriesView /> },
          { path: '/present', element: <DecksView /> },
          { path: '/map', element: <MapView /> },
          { path: '/playbook/*', element: <PlaybookView /> },
          { path: '*', element: <Page title="Page not found"><Link className="btn btn-primary" to="/">Go to overview</Link></Page> },
        ],
      },
    ],
  },
])

startSync()
createRoot(document.getElementById('root')!).render(<StrictMode><RouterProvider router={router} /></StrictMode>)

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Offline support is an extra: the app works without it.
    navigator.serviceWorker.register('/sw.js').catch(() => {})
  })
}
