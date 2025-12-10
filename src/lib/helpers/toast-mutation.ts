/** biome-ignore-all lint/suspicious/noExplicitAny: <intentional> */
import { type ToasterProps, toast } from 'sonner'

export interface ToastMutationOptions<TData, _> extends ToasterProps {
  loading?: string
  success?: string | ((data: TData) => string)
  error?: string | ((err: unknown) => string)
  onSuccess?: (data: TData) => void
  onError?: (err: unknown) => void
}

export async function toastMutation<TData, TVariables>(
  mutationFn: (
    values: TVariables,
    options?: { onSuccess?: (data: TData) => void; onError?: (err: unknown) => void }
  ) => void | Promise<TData> | { unwrap: () => Promise<TData> },
  values: TVariables,
  options?: ToastMutationOptions<TData, TVariables>
): Promise<TData> {
  const {
    loading = 'Loading...',
    success = 'Success!',
    error = 'Something went wrong',
    onSuccess,
    onError,
    ...restOptions
  } = options || {}

  const promise = new Promise<TData>((resolve, reject) => {
    const result = mutationFn(values, {
      onSuccess: (data: TData) => {
        onSuccess?.(data)
        resolve(data)
      },
      onError: (err: unknown) => {
        onError?.(err)
        reject(err)
      }
    })

    if (result instanceof Promise) {
      result
        .then((data) => {
          onSuccess?.(data)
          resolve(data)
        })
        .catch((err) => {
          onError?.(err)
          reject(err)
        })
    } else if (result && typeof (result as any).unwrap === 'function') {
      ;(result as { unwrap: () => Promise<TData> })
        .unwrap()
        .then((data) => {
          onSuccess?.(data)
          resolve(data)
        })
        .catch((err) => {
          onError?.(err)
          reject(err)
        })
    }
  })

  // Trigger toast, but don’t return its ID — return the actual promise
  toast.promise<TData>(promise, {
    ...restOptions,
    loading,

    success: (data) => {
      const message = typeof success === 'function' ? success(data) : success

      return {
        message,
        duration: 2000 // auto close in 2s on success
      }
    },

    error: (err) => {
      const message = typeof error === 'function' ? error(err) : error

      return {
        message,
        duration: Infinity // persist until dismissed
      }
    }
  })

  return promise
}
