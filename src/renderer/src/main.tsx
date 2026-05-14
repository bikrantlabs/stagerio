import '@renderer/main.css'

import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { router } from './router'
import { TooltipProvider } from './components/ui/tooltip'

const root = document.getElementById('root')

createRoot(root!).render(
  <TooltipProvider>
    <RouterProvider router={router} />
  </TooltipProvider>
)
