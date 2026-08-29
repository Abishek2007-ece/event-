import React from 'react'
import ReactDOM from 'react-dom/client'
import AppRoutes from './routes/AppRoutes'
import { AdminDataProvider } from './context/AdminDataContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AdminDataProvider><AppRoutes /></AdminDataProvider>
  </React.StrictMode>,
)
