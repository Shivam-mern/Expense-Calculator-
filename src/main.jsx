import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CapacitorUpdater } from '@capgo/capacitor-updater'

// Notify Capgo OTA that the app loaded successfully (prevents automatic rollback)
try {
  CapacitorUpdater.notifyAppReady().catch(() => {});
} catch {
  // Ignore if running outside Capacitor environment
}

// Listen for OTA update events
try {
  CapacitorUpdater.addListener('downloadComplete', () => {
    try {
      const toast = document.createElement('div');
      toast.textContent = '✨ Update ready! Restart app to apply.';
      toast.style.cssText = 'position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:#7c3aed;color:#fff;padding:12px 20px;border-radius:14px;font:500 14px sans-serif;z-index:9999;box-shadow:0 8px 30px #0004;';
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 5000);
    } catch {
      // Ignore DOM errors
    }
  }).catch(() => {});
} catch {
  // Ignore
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
