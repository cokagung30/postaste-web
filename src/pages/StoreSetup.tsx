import type { FormEvent } from 'react'
import { useSignOut } from '@/application/auth'
import { useCreateStore } from '@/application/store'
import AuthLayout from '@/components/AuthLayout'
import { ErrorAlert } from '@/components/states'
import { Button } from '@/components/ui/button'
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { Spinner } from '@/components/ui/spinner'

export default function StoreSetup() {
  const create = useCreateStore()
  const signOut = useSignOut()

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
    <AuthLayout title="Toko Anda" description="Nama ini tampil di struk pelanggan.">
      <ErrorAlert error={create.error} />
      <form onSubmit={onSubmit}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="name">Nama toko</FieldLabel>
            <Input id="name" name="name" required maxLength={60} />
          </Field>
          <Field>
            <FieldLabel htmlFor="timezone">Zona waktu</FieldLabel>
            <NativeSelect id="timezone" name="timezone" className="w-full">
              <NativeSelectOption value="Asia/Jakarta">WIB (Jakarta)</NativeSelectOption>
              <NativeSelectOption value="Asia/Makassar">WITA (Makassar, Denpasar)</NativeSelectOption>
              <NativeSelectOption value="Asia/Jayapura">WIT (Jayapura)</NativeSelectOption>
            </NativeSelect>
          </Field>
          <Field>
            <FieldLabel htmlFor="tax">Pajak (%)</FieldLabel>
            <Input
              id="tax"
              name="tax"
              type="number"
              min={0}
              max={100}
              step={1}
              defaultValue={0}
              required
              aria-describedby="tax-help"
            />
            <FieldDescription id="tax-help">Isi 0 bila tidak memungut pajak.</FieldDescription>
          </Field>
          <Button type="submit" size="lg" disabled={create.isPending}>
            {create.isPending && <Spinner aria-label="Memproses" />}
            Buat toko
          </Button>
        </FieldGroup>
      </form>
      <Button variant="ghost" onClick={signOut}>
        Keluar akun
      </Button>
    </AuthLayout>
  )
}
