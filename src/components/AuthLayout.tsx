import type { ReactNode } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

/** The screens before the dashboard: a form next to an illustration. */
export default function AuthLayout(props: { title: string; description: string; children: ReactNode }) {
  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col justify-center gap-6 p-4 md:p-8">
        <div className="mx-auto flex w-full max-w-md flex-col gap-6">
          <img src="/wordmark.svg" alt="POSTaste" className="h-9 self-start" />
          <Card className="[--card-spacing:--spacing(6)]">
            <CardHeader>
              <CardTitle className="text-2xl font-bold">
                <h1>{props.title}</h1>
              </CardTitle>
              <CardDescription>{props.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">{props.children}</CardContent>
          </Card>
        </div>
      </div>
      <aside className="hidden flex-col items-center justify-center gap-6 bg-secondary p-8 text-center lg:flex">
        <img src="/illustrations/menu.webp" alt="" className="w-full max-w-md" />
        <div className="max-w-sm">
          <p className="text-xl font-bold">Kelola warung lebih tenang</p>
          <p className="mt-2 text-muted-foreground">Lihat penjualan, menu, dan hasil tutup kasir dari satu tempat.</p>
        </div>
      </aside>
    </main>
  )
}
