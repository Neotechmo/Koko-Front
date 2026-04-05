import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { MenuPage } from './pages/MenuPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { CheckoutResultPage } from './pages/CheckoutResultPage';
import { type Language } from './utils/translations';

export default function App() {
  const [language, setLanguage] = useState<Language>('es');

  return (
    <CartProvider>
      <Routes>
        <Route path="/" element={<MenuPage language={language} onLanguageChange={setLanguage} />} />
        <Route path="/checkout" element={<CheckoutPage language={language} onLanguageChange={setLanguage} />} />
        <Route path="/checkout/result" element={<CheckoutResultPage language={language} onLanguageChange={setLanguage} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </CartProvider>
  );
}
