import { Clock, LayoutDashboard, LogOut, ReceiptText, UtensilsCrossed } from 'lucide-react'
import type { CSSProperties } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router'
import { useSignOut } from '@/application/auth'
import { Button } from '@/components/ui/button'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { Store } from '@/domain/models'

const links = [
  { to: '/', label: 'Ringkasan', icon: LayoutDashboard },
  { to: '/menu', label: 'Menu', icon: UtensilsCrossed },
  { to: '/transaksi', label: 'Transaksi', icon: ReceiptText },
  { to: '/shift', label: 'Shift', icon: Clock },
]

export default function Layout({ store, email }: { store: Store; email: string }) {
  return (
    <TooltipProvider>
      {/* Tablets start with the icon rail, so the tables have room. */}
      <SidebarProvider
        defaultOpen={window.innerWidth >= 1024}
        style={{ '--sidebar-width-icon': '4rem' } as CSSProperties}
      >
        <AppSidebar store={store} email={email} />
        <SidebarInset className="min-w-0">
          <header className="flex items-center gap-3 border-b bg-card p-3 md:hidden">
            <SidebarTrigger aria-label="Buka menu" />
            <span className="truncate font-semibold">{store.name}</span>
          </header>
          <div className="w-full max-w-6xl p-4 lg:p-8">
            <Outlet />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  )
}

function AppSidebar({ store, email }: { store: Store; email: string }) {
  const signOut = useSignOut()
  const { pathname } = useLocation()
  const { setOpenMobile } = useSidebar()
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="gap-3 p-4 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-2">
        <div className="flex items-center justify-between">
          <img src="/wordmark.svg" alt="POSTaste" className="h-7 group-data-[collapsible=icon]:hidden" />
          <SidebarTrigger className="size-10" aria-label="Buka atau tutup menu" />
        </div>
        <p className="truncate font-semibold text-foreground group-data-[collapsible=icon]:hidden">{store.name}</p>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <nav aria-label="Menu utama">
            <SidebarMenu className="group-data-[collapsible=icon]:items-center">
              {links.map(({ to, label, icon: Icon }) => (
                <SidebarMenuItem key={to}>
                  <SidebarMenuButton asChild isActive={pathname === to} tooltip={label} className="h-10 px-3 font-medium group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:justify-center">
                    <NavLink to={to} onClick={() => setOpenMobile(false)}>
                      <Icon aria-hidden />
                      <span>{label}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </nav>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-2">
        <p className="truncate text-sm group-data-[collapsible=icon]:hidden">{email}</p>
        <Button variant="outline" className="h-10" onClick={signOut}>
          <LogOut aria-hidden /> <span className="group-data-[collapsible=icon]:sr-only">Keluar</span>
        </Button>
      </SidebarFooter>
    </Sidebar>
  )
}
