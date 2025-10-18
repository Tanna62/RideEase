import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import router from './router/router.jsx'
import { RouterProvider } from 'react-router-dom'
import AuthProvider from './provider/AuthProvider.jsx'
import { HelmetProvider } from '@dr.pogodin/react-helmet'
import { APIProvider } from '@vis.gl/react-google-maps'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <APIProvider apiKey='AIzaSyDscqX1AOKSCi-u_K45lBlBIdSHzHGBloQ'>
      <HelmetProvider>
        <AuthProvider>
          <RouterProvider router={router} />
        </AuthProvider>
      </HelmetProvider>
    </APIProvider>
  </StrictMode>,
)
