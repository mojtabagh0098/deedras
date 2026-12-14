export interface ToastItem {
  id: number
  message: string
  type: 'success' | 'error' | 'info'
}

const toasts = ref<ToastItem[]>([])
let counter = 0

export function useToast() {
  function showToast(message: string, type: ToastItem['type'] = 'success') {
    const id = ++counter
    toasts.value.push({ id, message, type })
    setTimeout(() => {
      toasts.value = toasts.value.filter(toast => toast.id !== id)
    }, 2600)
  }

  return { toasts, showToast }
}
