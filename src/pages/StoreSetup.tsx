import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { FormEvent } from 'react'
import { ErrorText } from '@/components/states'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { api, type Store } from '@/lib/api'
import { supabase } from '@/lib/supabase'

export default function StoreSetup() {
  const queryClient = useQueryClient()
  const create = useMutation({
    mutationFn: (store: Omit<Store, 'id'>) => api<Store>('POST', '/store', store),
    // Also after an error: the store may exist already, created from the phone.
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['session'] }),
  })

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    create.mutate({
      name: String(form.get('name')).trim(),
      timezone: String(form.get('timezone')),
      tax_percent: Number(form.get('tax')),
    })
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-6 p-4">
      <Card>
        <CardContent className="flex flex-col gap-5">
          <div>
            <h1 className="text-2xl font-bold">Toko Anda</h1>
            <p className="text-muted-foreground">Nama ini tampil di struk pelanggan.</p>
          </div>
          <ErrorText error={create.error} />
          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Nama toko</Label>
              <Input id="name" name="name" required maxLength={60} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="timezone">Zona waktu</Label>
              <NativeSelect id="timezone" name="timezone" className="w-full">
                <NativeSelectOption value="Asia/Jakarta">WIB (Jakarta)</NativeSelectOption>
                <NativeSelectOption value="Asia/Makassar">WITA (Makassar, Denpasar)</NativeSelectOption>
                <NativeSelectOption value="Asia/Jayapura">WIT (Jayapura)</NativeSelectOption>
              </NativeSelect>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="tax">Pajak (%)</Label>
              <Input id="tax" name="tax" type="number" min={0} max={100} step={1} defaultValue={0} required />
              <p className="text-sm text-muted-foreground">Isi 0 bila tidak memungut pajak.</p>
            </div>
            <Button type="submit" size="lg" disabled={create.isPending}>
              Buat toko
            </Button>
          </form>
          <Button variant="ghost" onClick={() => supabase.auth.signOut({ scope: 'local' })}>
            Keluar akun
          </Button>
        </CardContent>
      </Card>
    </main>
  )
}
