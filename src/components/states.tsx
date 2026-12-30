import { CircleAlert } from 'lucide-react'
import type { ReactNode } from 'react'
import { Alert, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Spinner } from '@/components/ui/spinner'

export function Loading() {
  return (
    <div className="flex min-h-40 items-center justify-center">
      <Spinner className="size-6 text-primary" aria-label="Memuat" />
    </div>
  )
}

export function ErrorAlert({ error }: { error: Error | null }) {
  if (!error) return null
  return (
    <Alert variant="destructive">
      <CircleAlert aria-hidden />
      <AlertTitle>{error.message}</AlertTitle>
    </Alert>
  )
}

export function ErrorState(props: { error: Error; onRetry: () => void; onSignOut?: () => void }) {
  return (
    <div className="mx-auto flex max-w-sm flex-col gap-3 p-8">
      <ErrorAlert error={props.error} />
      <Button onClick={props.onRetry}>Coba lagi</Button>
      {props.onSignOut && (
        <Button variant="ghost" onClick={props.onSignOut}>
          Keluar akun
        </Button>
      )}
    </div>
  )
}

export function EmptyState(props: {
  image: 'cart' | 'history' | 'menu'
  title: string
  children: string
  action?: ReactNode
}) {
  return (
    <Empty className="border bg-card py-12">
      <EmptyHeader>
        <EmptyMedia>
          <img src={`/illustrations/${props.image}.webp`} alt="" className="h-36" />
        </EmptyMedia>
        <EmptyTitle className="text-base font-semibold">{props.title}</EmptyTitle>
        <EmptyDescription>{props.children}</EmptyDescription>
      </EmptyHeader>
      {props.action && <EmptyContent>{props.action}</EmptyContent>}
    </Empty>
  )
}

export function PageTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-bold tracking-tight">{children}</h1>
      {action}
    </div>
  )
}
