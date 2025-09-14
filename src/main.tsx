import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { CartProvider } from './hooks/useCart'
import { ShopProvider } from './contexts/ShopContext'

createRoot(document.getElementById("root")!).render(
  <ShopProvider>
    <CartProvider>
      <App />
    </CartProvider>
  </ShopProvider>
);
