import '@renderer/main.css'

import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { router } from './router'
import { TooltipProvider } from './components/ui/tooltip'
import { Toaster } from './components/ui/sonner'

const root = document.getElementById('root')

createRoot(root!).render(
  <TooltipProvider>
    <Toaster position="bottom-right" richColors />
    <RouterProvider router={router} />
  </TooltipProvider>
)
