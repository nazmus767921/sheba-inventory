export function formatDate(date: string | null): string {
  return date
    ? new Date(date).toLocaleString('en-BD', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    : '—'
}
