import { create } from 'zustand'

type ToastTone = 'success' | 'info' | 'error'

export interface Toast {
  id: number
  message: string
  tone: ToastTone
}

interface ToastState {
  toasts: Toast[]
  addToast: (message: string, tone: ToastTone) => void
  dismissToast: (id: number) => void
}

let nextToastId = 0

export const useToastStore = create<ToastState>()((set) => ({
  toasts: [],
  addToast: (message, tone) => {
    const toast = { id: nextToastId++, message, tone }
    set(({ toasts }) => ({ toasts: [...toasts, toast].slice(-4) }))
  },
  dismissToast: (id) =>
    set(({ toasts }) => ({
      toasts: toasts.filter((toast) => toast.id !== id),
    })),
}))

export function showToast(message: string, tone: ToastTone = 'success') {
  useToastStore.getState().addToast(message, tone)
}
