import type { AuthError } from '@supabase/supabase-js'
import { useMutation } from '@tanstack/react-query'
import { type FormEvent, useState } from 'react'
import { ErrorText } from '@/components/states'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { supabase } from '@/lib/supabase'

const messages: Record<string, string> = {
  invalid_credentials: 'Email atau password salah.',
  email_not_confirmed: 'Email belum dikonfirmasi. Buka tautan di email Anda.',
  user_already_exists: 'Email ini sudah terdaftar. Silakan masuk.',
  email_exists: 'Email ini sudah terdaftar. Silakan masuk.',
  weak_password: 'Password terlalu lemah. Pakai minimal 8 karakter.',
  over_request_rate_limit: 'Terlalu banyak percobaan. Tunggu sebentar.',
  over_email_send_rate_limit: 'Terlalu banyak percobaan. Tunggu sebentar.',
}

function check(error: AuthError | null) {
  if (error) throw new Error(messages[error.code ?? ''] ?? 'Gagal masuk. Periksa koneksi, lalu coba lagi.')
}

export default function SignIn() {
  const [registering, setRegistering] = useState(false)

  // On success App notices the new session and leaves this page.
  const submit = useMutation({
    mutationFn: async (form: FormData) => {
      const email = String(form.get('email')).trim()
      const password = String(form.get('password'))
      if (!registering) {
        check((await supabase.auth.signInWithPassword({ email, password })).error)
        return false
      }
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: String(form.get('name')).trim() }, emailRedirectTo: location.origin },
      })
      check(error)
      return !data.session
    },
    onSuccess: (mustConfirm) => {
      if (mustConfirm) setRegistering(false)
    },
  })
  const google = useMutation({
    mutationFn: async () =>
      check(
        (await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin } })).error,
      ),
  })

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    submit.mutate(new FormData(event.currentTarget))
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-6 p-4">
      <img src="/wordmark.svg" alt="POSTaste" className="h-9 self-start" />
      <Card>
        <CardContent className="flex flex-col gap-5">
          <h1 className="text-2xl font-bold">{registering ? 'Buat akun baru' : 'Masuk ke dashboard'}</h1>
          {submit.data === true && (
            <p role="status" className="rounded-lg bg-green-100 px-3 py-2 text-sm font-medium text-green-800">
              Akun dibuat. Buka tautan di email Anda, lalu masuk di sini.
            </p>
          )}
          <ErrorText error={submit.error ?? google.error} />
          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            {registering && (
              <div className="grid gap-2">
                <Label htmlFor="name">Nama Anda</Label>
                <Input id="name" name="name" required maxLength={60} autoComplete="name" />
              </div>
            )}
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required autoComplete="email" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                minLength={registering ? 8 : undefined}
                autoComplete={registering ? 'new-password' : 'current-password'}
              />
            </div>
            <Button type="submit" size="lg" disabled={submit.isPending}>
              {registering ? 'Daftar' : 'Masuk'}
            </Button>
          </form>
          <Button variant="outline" size="lg" disabled={google.isPending} onClick={() => google.mutate()}>
            <img src="/google.svg" alt="" className="size-4" /> Lanjutkan dengan Google
          </Button>
          <Button variant="link" onClick={() => setRegistering(!registering)}>
            {registering ? 'Sudah punya akun? Masuk' : 'Belum punya akun? Daftar'}
          </Button>
        </CardContent>
      </Card>
    </main>
  )
}
