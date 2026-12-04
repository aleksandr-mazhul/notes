import { useEffect } from 'react'
import { type Toast, useToastStore } from '../stores/toast.state.ts'

const toastSymbols = { success: '✓', info: 'ℹ', error: '!' }

function ToastItem({ id, message, tone }: Toast) {
  const dismissToast = useToastStore((state) => state.dismissToast)

  useEffect(() => {
    const timeout = window.setTimeout(() => dismissToast(id), 5000)
    return () => window.clearTimeout(timeout)
  }, [dismissToast, id])

  return (
    <div className="pointer-events-auto flex items-start gap-3 rounded-lg border border-line-strong bg-surface p-3 text-ink shadow-lg">
      <span
        aria-hidden="true"
        className={`grid size-6 shrink-0 place-items-center rounded-md text-sm font-semibold ${
          tone === 'error' ? 'bg-danger-soft text-danger' : 'bg-tag text-ink'
        }`}
      >
        {toastSymbols[tone]}
      </span>
      <div
        role={tone === 'error' ? 'alert' : 'status'}
        className="min-w-0 flex-1 wrap-anywhere pt-0.5 text-sm"
      >
        {message}
      </div>
      <button
        type="button"
        aria-label="Dismiss notification"
        className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-md text-lg leading-none text-muted hover:bg-tag hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
        onClick={() => dismissToast(id)}
      >
        <span aria-hidden="true">×</span>
      </button>
    </div>
  )
}

export default function ToastViewport() {
  const toasts = useToastStore((state) => state.toasts)

  return (
    <div className="pointer-events-none fixed inset-x-5 bottom-20 z-[60] flex max-w-sm flex-col gap-2 sm:right-auto sm:bottom-5 sm:w-96">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} {...toast} />
      ))}
    </div>
  )
}
