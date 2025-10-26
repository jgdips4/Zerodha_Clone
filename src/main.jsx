import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './landing_page/home/HomePage.jsx'
import Signup from './landing_page/signup/Signup.jsx'
import About from './landing_page/about/AboutPage.jsx'
import PricingPage from './landing_page/pricing/PricingPage.jsx'
import ProductsPage from './landing_page/products/ProductsPage.jsx'
import SupportPage from './landing_page/support/SupportPage.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage/>} ></Route>
      <Route path="/signup" element={<Signup/>} ></Route>
      <Route path="/about" element={<About/>} ></Route>
      <Route path="/products" element={<ProductsPage/>} ></Route>
      <Route path="/pricing" element={<PricingPage/>} ></Route>
      <Route path="/support" element={<SupportPage/>} ></Route>
    </Routes>
  </BrowserRouter>
)
