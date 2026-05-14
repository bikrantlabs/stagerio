import { createBrowserRouter } from 'react-router'
import App from './App'
import EditingPage from './editing-page'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />
  },
  {
    path: '/image/:imageId',
    element: <EditingPage />
  }
])
