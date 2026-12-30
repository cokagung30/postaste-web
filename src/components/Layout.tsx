import { Clock, LayoutDashboard, LogOut, ReceiptText, UtensilsCrossed } from 'lucide-react'
import { NavLink, Outlet } from 'react-router'
import { Button } from '@/components/ui/button'
import type { Store } from '@/lib/api'
import { supabase } from '@/lib/supabase'
import { cn } from '@/lib/utils'

const links = [
  { to: '/', label: 'Ringkasan', icon: LayoutDashboard },
  { to: '/menu', label: 'Menu', icon: UtensilsCrossed },
  { to: '/transaksi', label: 'Transaksi', icon: ReceiptText },
  { to: '/shift', label: 'Shift', icon: Clock },
]

export default function Layout({ store, email }: { store: Store; email: string }) {
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[15rem_1fr]">
      <header className="flex flex-col gap-4 border-b bg-card p-4 md:sticky md:top-0 md:h-dvh md:border-r md:border-b-0">
        <img src="/wordmark.svg" alt="POSTaste" className="h-7 self-start" />
        <p className="truncate font-semibold">{store.name}</p>
        <nav aria-label="Menu utama" className="flex gap-1 overflow-x-auto md:flex-col">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap',
                  isActive ? 'bg-secondary text-secondary-foreground' : 'text-muted-foreground hover:bg-muted',
                )
              }
            >
              <Icon className="size-4" aria-hidden />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center justify-between gap-2 md:mt-auto md:flex-col md:items-stretch">
          <p className="truncate text-sm text-muted-foreground">{email}</p>
          <Button variant="outline" onClick={() => supabase.auth.signOut({ scope: 'local' })}>
            <LogOut aria-hidden /> Keluar
          </Button>
        </div>
      </header>
      <main className="w-full max-w-6xl p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  )
}
