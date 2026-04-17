import { useState, useEffect, useCallback } from 'react'
import { CalendarPage } from '@/pages/calendar'
import { DashboardPage } from '@/pages/dashboard'
import { DirectoryPage } from '@/pages/directory'
import { HomePage } from '@/pages/home'
import { InvoicePage } from '@/pages/invoice'
import { ProductsPage } from '@/pages/products'
import { SettingsPage } from '@/pages/settings'
import { AppShell } from '@/components/layout/shell'
import './styles/index.css'

const pages: Record<string, () => React.JSX.Element> = {
  '/': HomePage,
  '/dashboard': DashboardPage,
  '/directory': DirectoryPage,
  '/calendar': CalendarPage,
  '/products': ProductsPage,
  '/settings': SettingsPage,
  '/invoice': InvoicePage,
}

function App() {
  const [path, setPath] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname || '/'
    }
    return '/'
  })

  const navigate = useCallback((newPath: string) => {
    window.history.pushState({}, '', newPath)
    setPath(newPath)
  }, [])

  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname)
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const Page = pages[path] || HomePage

  return (
    <AppShell navigate={navigate}>
      <Page />
    </AppShell>
  )
}

export default App
