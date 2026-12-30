import type { OrderPage, Product, Session, Shift, Store, Summary } from './models'

/** Methods reject with an Error whose message can be shown to the user. */
export interface AuthRepository {
  /** Calls back with the signed-in user's ID or null, now and on every change. Returns unsubscribe. */
  onUserChange(callback: (userId: string | null) => void): () => void
  signIn(email: string, password: string): Promise<void>
  /** Resolves to true when the account must be confirmed by email first. */
  register(name: string, email: string, password: string): Promise<boolean>
  signInWithGoogle(): Promise<void>
  signOut(): Promise<void>
}

export interface StoreRepository {
  session(): Promise<Session>
  createStore(store: Omit<Store, 'id'>): Promise<Store>
  summary(date: string): Promise<Summary>
  products(): Promise<Product[]>
  saveProduct(product: Product): Promise<void>
  archiveProduct(id: string): Promise<void>
  shifts(): Promise<Shift[]>
  /** Newest first. Pass the previous page's next, or '' for the first page. */
  orders(before: string): Promise<OrderPage>
}

export type Repositories = { auth: AuthRepository; store: StoreRepository }
