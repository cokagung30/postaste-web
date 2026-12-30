const money = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })

export const rupiah = (amount: number) => money.format(amount)

/** In the store's timezone, not the browser's. The year shows only when it is not this year. */
export const dateTime = (iso: string, timeZone: string) => {
  const year = (date: Date) => date.toLocaleString('en', { year: 'numeric', timeZone })
  const date = new Date(iso)
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: year(date) === year(new Date()) ? undefined : 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone,
  }).format(date)
}

/** Today in the store's timezone, as YYYY-MM-DD. */
export const today = (timeZone: string) => new Intl.DateTimeFormat('en-CA', { timeZone }).format(new Date())
