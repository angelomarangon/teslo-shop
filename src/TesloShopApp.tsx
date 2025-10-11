import { RouterProvider } from "react-router"
import { appRouter } from "./router/app.router"
import { QueryClientProvider, QueryClient, useQuery } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { Toaster } from 'sonner'
import type { PropsWithChildren } from "react"
import { CustomFullScreanLoading } from "./components/custom/CustomFullScreanLoading"
import { useAuthStore } from "./auth/store/auth.store"

const queryClient = new QueryClient();

const CheckAuthProvider = ({ children }: PropsWithChildren) => {
  const {CheckAuthStatus} = useAuthStore()

  const { isLoading } = useQuery({
    queryKey: ['auth'],
    queryFn: CheckAuthStatus,
    retry: false,
    refetchInterval: 1000 * 60 * 1.5, // 1H30M
    refetchOnWindowFocus: true // cuando el usuario no esta pero la pantalla hace focus en la app
  })

  if(isLoading) return <CustomFullScreanLoading />

  return children
}

export const TesloShopApp = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster />

      <CheckAuthProvider>
        <RouterProvider router={appRouter} />
      </CheckAuthProvider>

      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}

