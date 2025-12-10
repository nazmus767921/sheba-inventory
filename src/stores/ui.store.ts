'use client'

import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'

/* -------------------------------------------------------------------------- */
/*                                STORE TYPINGS                               */
/* -------------------------------------------------------------------------- */

type UIStoreState = {
  isModalOpen: boolean
  topbarTitle: string
}
type UIStoreActions = {
  actions: {
    changeModalState: (open: boolean) => void
    setTopbarTitle: (title: string) => void
  }
}

type UIStore = UIStoreState & UIStoreActions

/* -------------------------------------------------------------------------- */
/*                                    STORE                                   */
/* -------------------------------------------------------------------------- */

const useUIStore = create<UIStore>()(
  immer((set) => ({
    isModalOpen: false,
    topbarTitle: 'Sheba Inventory',
    actions: {
      changeModalState: (open) =>
        set((state) => {
          state.isModalOpen = open
        }),
      setTopbarTitle: (title) =>
        set((state) => {
          if (!title) return

          state.topbarTitle = title
        })
    }
  }))
)

/* -------------------------------------------------------------------------- */
/*                                    HOOKS                                   */
/* -------------------------------------------------------------------------- */
export const useUIStoreActions = () => useUIStore((store) => store.actions)

export const useModalState = () => useUIStore((store) => store.isModalOpen)
export const useTopbarTitle = () => useUIStore((s) => s.topbarTitle)
