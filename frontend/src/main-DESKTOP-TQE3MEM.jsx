import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google' // 1. Import Google Provider

import { registerSW } from 'virtual:pwa-register'

// ------------------------------------------------
// 2. PWA Configuration (Keeps your app offline-ready)
// ------------------------------------------------
registerSW({
  immediate: true,
  onNeedRefresh() {
    console.log("New content available")
  },
  onOfflineReady() {
    console.log("App ready offline")
  }
})

// ------------------------------------------------
// 3. Google Client Configuration
// ------------------------------------------------
// 🔴 IMPORTANT: Replace this string with the Client ID you copied from Google Cloud
const CLIENT_ID = "YOUR_PASTED_CLIENT_ID_GOES_HERE.apps.googleusercontent.com"; 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* 4. Wrap App in Google Provider */}
    <GoogleOAuthProvider clientId={"385815852386-rsnfba2n28meu8bcm003p1sgje0gpif0.apps.googleusercontent.com"}>
      <App />
    </GoogleOAuthProvider>
  </StrictMode>
)