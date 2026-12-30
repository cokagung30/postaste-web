import { Navigate, Route, Routes } from 'react-router'
import { useSession, useSignOut, useUserId } from '@/application/auth'
import Layout from '@/components/Layout'
import { ErrorState, Loading } from '@/components/states'
import Orders from '@/pages/Orders'
import Overview from '@/pages/Overview'
import Products from '@/pages/Products'
import Shifts from '@/pages/Shifts'
import SignIn from '@/pages/SignIn'
import StoreSetup from '@/pages/StoreSetup'

export default function App() {
  const userId = useUserId()
  const session = useSession(userId)
  const signOut = useSignOut()

  if (userId === undefined) return <Loading />
  if (userId === null) return <SignIn />
  if (session.isPending) return <Loading />
  if (session.isError) {
    return <ErrorState error={session.error} onRetry={() => session.refetch()} onSignOut={signOut} />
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
