import { MobileTopbar } from '@/components/mobile-topbar'
import { NavMobile } from '@/components/nav-mobile'
import { NavbarDesktop } from '@/components/navbar-desktop'
import QueryClientProviderWrapper from '@/components/providers/query-client-wrapper'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import '@fontsource-variable/inter'
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { NuqsAdapter } from 'nuqs/adapters/next/app'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin']
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin']
})

export const metadata: Metadata = {
  title: 'Sheba Inventory',
  description: 'Inventory app for shebahomeohall.com',
  appleWebApp: {
    title: 'Inventory'
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <section className='grid min-h-screen max-w-screen grid-rows-[auto_1fr] pb-20 md:py-0'>
          <ThemeProvider attribute='class' defaultTheme='system' enableSystem disableTransitionOnChange>
            <div className='hidden md:block'>
              <NavbarDesktop />
            </div>
            <div className='md:hidden'>
              <MobileTopbar />
            </div>
            <QueryClientProviderWrapper>
              <NuqsAdapter>
                <div className='row-span-1 grid min-h-full grid-cols-1 grid-rows-1'>
                  <div className='min-h-full py-2 md:py-6'>{children}</div>
                  <NavMobile className='fixed right-0 bottom-0 left-0 z-50 md:hidden' />
                </div>
                <Toaster richColors closeButton position='top-center' />
              </NuqsAdapter>
            </QueryClientProviderWrapper>
            {/* </SidebarInset>
				</SidebarProvider> */}
          </ThemeProvider>
          {/* <TanStackRouterDevtools /> */}
        </section>
      </body>
    </html>
  )
}
