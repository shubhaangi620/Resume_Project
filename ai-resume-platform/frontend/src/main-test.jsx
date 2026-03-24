import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

// Simple test component
function TestApp() {
  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto', fontFamily: 'Arial' }}>
      <h1 style={{ color: '#3b82f6', marginBottom: '20px' }}>✅ React is Working!</h1>
      <p style={{ fontSize: '18px', marginBottom: '10px' }}>If you see this page, React is loading correctly.</p>
      <p style={{ color: '#666' }}>The issue is likely in one of the app components.</p>
      
      <div style={{ marginTop: '30px', padding: '20px', background: '#f0f0f0', borderRadius: '8px' }}>
        <h2 style={{ marginBottom: '15px' }}>Diagnostic Results:</h2>
        <ul style={{ lineHeight: '1.8' }}>
          <li>✅ React: Loaded</li>
          <li>✅ ReactDOM: Loaded</li>
          <li>✅ CSS: {document.querySelector('style') ? 'Loaded' : 'Not loaded'}</li>
          <li>✅ Vite Dev Server: Running</li>
        </ul>
      </div>
      
      <div style={{ marginTop: '20px', padding: '15px', background: '#fff3cd', borderRadius: '8px', border: '1px solid #ffc107' }}>
        <strong>Next Step:</strong> Check browser console (F12) for JavaScript errors in the main app.
      </div>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <TestApp />
  </React.StrictMode>,
)
