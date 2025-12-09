import React from 'react';
import ReactDOM from 'react-dom/client';
import { MainLayout } from './components/layout/MainLayout';
import './index.css';

// Initialize MSW in development (non-blocking)
async function enableMocking() {
  if (import.meta.env.MODE !== 'development') {
    return;
  }

  try {
    const { worker } = await import('./mocks/browser');
    await worker.start({
      onUnhandledRequest: 'bypass',
    });
    console.log('✅ MSW initialized successfully');
  } catch (error) {
    console.warn('⚠️ MSW initialization failed, continuing without mocks:', error);
  }
}

// Start the app immediately, MSW will initialize in background
const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(
  <React.StrictMode>
    <MainLayout />
  </React.StrictMode>
);

// Initialize MSW in background (non-blocking)
enableMocking().catch((error) => {
  console.warn('MSW setup error:', error);
});

