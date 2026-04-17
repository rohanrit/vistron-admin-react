import { useState } from 'react'
import { cn } from '@/utils'
import {
  ChevronLeft,
  ChevronRight,
  Home,
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  Settings,
  Package,
  Moon,
  Sun,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const navItems = [
  { icon: Home, label: 'Home', href: '/' },
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: Users, label: 'Directory', href: '/directory' },
  { icon: Calendar, label: 'Calendar', href: '/calendar' },
  { icon: FileText, label: 'Invoice', href: '/invoice' },
  { icon: Package, label: 'Products', href: '/products' },
  { icon: Settings, label: 'Settings', href: '/settings' },
]

export function Sidebar({
  navigate,
  currentPath,
}: {
  navigate?: (path: string) => void
  currentPath?: string
}) {
  const [collapsed, setCollapsed] = useState(false)

  const handleNav = (href: string) => {
    if (navigate) {
      navigate(href)
    } else {
      window.history.pushState({}, '', href)
      window.dispatchEvent(new PopStateEvent('popstate'))
    }
  }

  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-30 flex flex-col border-r border-[var(--border)] bg-[var(--sidebar-bg)] transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      <div className='flex h-16 items-center justify-between px-4'>
        {!collapsed && (
          <span className='text-lg font-bold text-[var(--sidebar-foreground)]'>
            Vistron
          </span>
        )}
        <Button
          variant='ghost'
          size='icon'
          className='hidden md:flex'
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </Button>
      </div>
      <nav className='flex-1 space-y-1 p-2'>
        {navItems.map((item) => (
          <button
            key={item.href}
            onClick={() => handleNav(item.href)}
            className={cn(
              'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              (currentPath || window.location.pathname) === item.href
                ? 'bg-[var(--sidebar-accent)] text-[var(--sidebar-primary)]'
                : 'text-[var(--sidebar-foreground)] hover:bg-[var(--sidebar-accent)]',
              collapsed && 'justify-center'
            )}
          >
            <item.icon size={20} />
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>
    </aside>
  )
}

export function Header({ className }: { className?: string }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'dark'
    }
    return 'dark'
  })

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
    localStorage.setItem('theme', newTheme)
  }

  return (
    <header
      className={cn(
        'flex h-16 items-center justify-between border-b border-[var(--border)] bg-[var(--bg)] px-6',
        className
      )}
    >
      <div className='hidden md:block'>
        <h2 className='text-lg font-semibold'>Dashboard</h2>
      </div>
      <div className='flex items-center gap-4'>
        <Button variant='ghost' size='icon' onClick={toggleTheme}>
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </Button>
        <Button variant='outline' size='sm'>
          Sign In
        </Button>
      </div>
    </header>
  )
}

export function AppShell({
  children,
  navigate,
  currentPath,
}: {
  children: React.ReactNode
  navigate?: (path: string) => void
  currentPath?: string
}) {
  return (
    <div className='flex min-h-screen'>
      <Sidebar navigate={navigate} currentPath={currentPath} />
      <div className='flex flex-1 flex-col md:ml-64'>
        <Header />
        <main className='flex-1 bg-[var(--bg)] p-6'>{children}</main>
      </div>
    </div>
  )
}
