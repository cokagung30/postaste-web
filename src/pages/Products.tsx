import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Archive, Pencil, Plus } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { Empty, ErrorState, ErrorText, Loading, PageTitle } from '@/components/states'
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { api, type Product } from '@/lib/api'
import { rupiah } from '@/lib/format'

/** The ID is made here, so pressing save again after a lost reply cannot add the product twice. */
const blank = (): Product => ({ id: crypto.randomUUID(), name: '', category: '', price: 0 })

export default function Products() {
  const queryClient = useQueryClient()
  const [editing, setEditing] = useState<Product | null>(null)
  const [archiving, setArchiving] = useState<Product | null>(null)
  const { data, error, isPending, refetch } = useQuery({
    queryKey: ['products'],
    queryFn: () => api<{ products: Product[] }>('GET', '/products').then((res) => res.products),
  })
  const refresh = () => queryClient.invalidateQueries({ queryKey: ['products'] })
  const save = useMutation({
    mutationFn: ({ id, ...body }: Product) => api('PUT', `/products/${id}`, body),
    onSuccess: () => {
      setEditing(null)
      return refresh()
    },
  })
  const archive = useMutation({
    mutationFn: (id: string) => api('DELETE', `/products/${id}`),
    onSuccess: () => {
      setArchiving(null)
      return refresh()
    },
  })

  function edit(product: Product) {
    save.reset()
    setEditing(product)
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    save.mutate({
      id: editing!.id,
      name: String(form.get('name')).trim(),
      category: String(form.get('category')).trim(),
      price: Number(form.get('price')),
    })
  }

  const categories = [...new Set(data?.map((product) => product.category))]
  const isNew = !data?.some((product) => product.id === editing?.id)

  return (
    <>
      <PageTitle
        action={
          <Button size="lg" onClick={() => edit(blank())}>
            <Plus aria-hidden /> Tambah menu
          </Button>
        }
      >
        Menu
      </PageTitle>
      {isPending && <Loading />}
      {error && <ErrorState error={error} onRetry={refetch} />}
      {data?.length === 0 && <Empty>Belum ada menu. Tambahkan menu pertama agar kasir bisa mulai berjualan.</Empty>}
      {!!data?.length && (
        <div className="rounded-xl border bg-card p-2">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead className="text-right">Harga</TableHead>
                <TableHead>
                  <span className="sr-only">Aksi</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell className="text-right tabular-nums">{rupiah(product.price)}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" aria-label={`Ubah ${product.name}`} onClick={() => edit(product)}>
                      <Pencil aria-hidden />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Arsipkan ${product.name}`}
                      onClick={() => {
                        archive.reset()
                        setArchiving(product)
                      }}
                    >
                      <Archive aria-hidden />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={!!editing} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{isNew ? 'Tambah menu' : 'Ubah menu'}</DialogTitle>
            <DialogDescription>Kasir melihat perubahan setelah memuat ulang menu.</DialogDescription>
          </DialogHeader>
          <ErrorText error={save.error} />
          <form key={editing?.id} onSubmit={onSubmit} className="flex flex-col gap-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Nama</Label>
              <Input id="name" name="name" required maxLength={80} defaultValue={editing?.name} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="category">Kategori</Label>
              <Input
                id="category"
                name="category"
                required
                maxLength={40}
                list="categories"
                defaultValue={editing?.category}
                placeholder="Makanan"
              />
              <datalist id="categories">
                {categories.map((category) => (
                  <option key={category} value={category} />
                ))}
              </datalist>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="price">Harga (Rp)</Label>
              <Input
                id="price"
                name="price"
                type="number"
                required
                min={0}
                max={1_000_000_000}
                step={1}
                defaultValue={isNew ? '' : editing?.price}
              />
            </div>
            <Button type="submit" size="lg" disabled={save.isPending}>
              Simpan
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!archiving} onOpenChange={(open) => !open && setArchiving(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Arsipkan {archiving?.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              Menu ini hilang dari kasir. Transaksi lama tetap tersimpan. Menu yang diarsipkan belum bisa dikembalikan
              dari dashboard.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <ErrorText error={archive.error} />
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <Button variant="destructive" disabled={archive.isPending} onClick={() => archive.mutate(archiving!.id)}>
              Arsipkan
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
