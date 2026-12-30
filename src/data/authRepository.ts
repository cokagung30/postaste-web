import type { AuthError } from '@supabase/supabase-js'
import type { AuthRepository } from '@/domain/repositories'
import { supabase } from './supabase'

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

export const authRepository: AuthRepository = {
  onUserChange(callback) {
    const { data } = supabase.auth.onAuthStateChange((_, session) => callback(session?.user.id ?? null))
    return () => data.subscription.unsubscribe()
  },
  async signIn(email, password) {
    check((await supabase.auth.signInWithPassword({ email, password })).error)
  },
  async register(name, email, password) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: name }, emailRedirectTo: location.origin },
    })
    check(error)
    return !data.session
  },
  async signInWithGoogle() {
    check((await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin } })).error)
  },
  async signOut() {
    await supabase.auth.signOut({ scope: 'local' })
  },
}
