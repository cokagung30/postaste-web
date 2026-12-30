import { MailCheck } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { useGoogleSignIn, useSignIn } from '@/application/auth'
import AuthLayout from '@/components/AuthLayout'
import { ErrorAlert } from '@/components/states'
import { Alert, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Field, FieldGroup, FieldLabel, FieldSeparator } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner'

export default function SignIn() {
  const [registering, setRegistering] = useState(false)

  const submit = useSignIn()
  const google = useGoogleSignIn()

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    submit.mutate(
      {
        name: registering ? String(form.get('name')).trim() : undefined,
        email: String(form.get('email')).trim(),
        password: String(form.get('password')),
      },
      { onSuccess: (mustConfirm) => mustConfirm && setRegistering(false) },
    )
  }

  return (
    <AuthLayout
      title={registering ? 'Buat akun baru' : 'Masuk ke dashboard'}
      description={
        registering ? 'Akun ini juga dipakai di aplikasi kasir.' : 'Pakai akun yang sama dengan aplikasi kasir.'
      }
    >
      {submit.data === true && (
        <Alert role="status" className="text-green-800">
          <MailCheck aria-hidden />
          <AlertTitle>Akun dibuat. Buka tautan di email Anda, lalu masuk di sini.</AlertTitle>
        </Alert>
      )}
      <ErrorAlert error={submit.error ?? google.error} />
      <form onSubmit={onSubmit}>
        <FieldGroup>
          {registering && (
            <Field>
              <FieldLabel htmlFor="name">Nama Anda</FieldLabel>
              <Input id="name" name="name" required maxLength={60} autoComplete="name" />
            </Field>
          )}
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input id="email" name="email" type="email" required autoComplete="email" />
          </Field>
          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <Input
              id="password"
              name="password"
              type="password"
              required
              minLength={registering ? 8 : undefined}
              autoComplete={registering ? 'new-password' : 'current-password'}
            />
          </Field>
          <Button type="submit" size="lg" disabled={submit.isPending}>
            {submit.isPending && <Spinner aria-label="Memproses" />}
            {registering ? 'Daftar' : 'Masuk'}
          </Button>
          <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">atau</FieldSeparator>
          <Button type="button" variant="outline" size="lg" disabled={google.isPending} onClick={() => google.mutate()}>
            <img src="/google.svg" alt="" className="size-4" /> Lanjutkan dengan Google
          </Button>
        </FieldGroup>
      </form>
      <Button variant="link" onClick={() => setRegistering(!registering)}>
        {registering ? 'Sudah punya akun? Masuk' : 'Belum punya akun? Daftar'}
      </Button>
    </AuthLayout>
  )
}
