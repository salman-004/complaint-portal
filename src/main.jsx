import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ComplaintProvider } from './ComplaintContext'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ComplaintProvider><App /></ComplaintProvider>
  </BrowserRouter>
)
