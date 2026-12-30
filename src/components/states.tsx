import { LoaderCircle } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'

export function Loading() {
  return (
    <div role="status" className="flex min-h-40 items-center justify-center">
      <LoaderCircle className="size-6 animate-spin text-primary" aria-hidden />
      <span className="sr-only">Memuat</span>
    </div>
  )
}

export function ErrorText({ error }: { error: Error | null }) {
  if (!error) return null
  return (
    <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm font-medium text-destructive">
      {error.message}
    </p>
  )
}

export function ErrorState(props: { error: Error; onRetry: () => void; onSignOut?: () => void }) {
  return (
    <div className="mx-auto flex max-w-sm flex-col gap-3 p-8">
      <ErrorText error={props.error} />
      <Button onClick={props.onRetry}>Coba lagi</Button>
      {props.onSignOut && (
        <Button variant="ghost" onClick={props.onSignOut}>
          Keluar akun
        </Button>
      )}
    </div>
  )
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">{children}</p>
}

export function PageTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-bold tracking-tight">{children}</h1>
      {action}
    </div>
  )
}
