
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AdminPage from './AdminPage';
import CartPage from './CartPage';
import OrderTrackingPage from './OrderTrackingPage.js'; 


function App() {
  return (
    <BrowserRouter>
      <div>
        <Routes>
          <Route path="/" element={<AdminPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/track-order/:orderId" element={<OrderTrackingPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
