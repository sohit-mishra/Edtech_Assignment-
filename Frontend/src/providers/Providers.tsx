"use client"

import { Provider } from "react-redux"
import { store } from "@/store"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactNode } from "react"
import { Toaster } from "@/components/ui/sonner"

const queryClient = new QueryClient()

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        {children}
          <Toaster position="top-center"/>
      </QueryClientProvider>
    </Provider>
  )
}