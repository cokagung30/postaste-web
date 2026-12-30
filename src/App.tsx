import type { Session as AuthSession } from '@supabase/supabase-js'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import Layout from '@/components/Layout'
import { ErrorState, Loading } from '@/components/states'
import { api, type Session } from '@/lib/api'
import { supabase } from '@/lib/supabase'
import Orders from '@/pages/Orders'
import Overview from '@/pages/Overview'
import Products from '@/pages/Products'
import Shifts from '@/pages/Shifts'
import SignIn from '@/pages/SignIn'
import StoreSetup from '@/pages/StoreSetup'

export default function App() {
  const [auth, setAuth] = useState<AuthSession | null>()
  const queryClient = useQueryClient()

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      // Another account must never see the previous one's cached data.
      if (event === 'SIGNED_OUT') queryClient.clear()
      setAuth(session)
    })
    return () => data.subscription.unsubscribe()
  }, [queryClient])

  const userId = auth?.user.id
  const session = useQuery({
    queryKey: ['session', userId],
    queryFn: () => api<Session>('GET', '/session'),
    enabled: !!userId,
  })

  if (auth === undefined) return <Loading />
  if (auth === null) return <SignIn />
  if (session.isPending) return <Loading />
  if (session.isError) {
    return (
      <ErrorState
        error={session.error}
        onRetry={() => session.refetch()}
        onSignOut={() => supabase.auth.signOut({ scope: 'local' })}
      />
    )
  }
  const store = session.data.store
  if (!store) return <StoreSetup />

  return (
    <Routes>
      <Route element={<Layout store={store} email={session.data.user.email} />}>
        <Route index element={<Overview store={store} />} />
        <Route path="menu" element={<Products />} />
        <Route path="transaksi" element={<Orders store={store} />} />
        <Route path="shift" element={<Shifts store={store} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
