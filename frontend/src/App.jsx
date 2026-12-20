
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import MyCustomizations from "./pages/MyCustomizations";
import Categories from "./pages/Categories";
import CartPage from "./pages/CartPage";
import MyOrders from "./pages/MyOrders";
import LoginPage from "./pages/LoginPage";

import SareePage from "./pages/SareePage";
import KurtaPage from "./pages/KurtaPage";
import KurtaSetsPage from "./pages/KurtaSetsPage";
import JeansPage from "./pages/JeansPage";
import LehengaPage from "./pages/LehengaPage";
import DressPage from "./pages/DressPage";
import TshirtPage from "./pages/TshirtPage";

import ProductDetail from "./pages/ProductDetail";
import CheckoutPage from "./pages/CheckoutPage";
import CustomizePage from "./pages/CustomizePage";

import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
      
<Router>
  <Navbar />

  <Routes>
    <Route
      path="/"
      element={
        <>
          <Home />
          <Categories />
        </>
      }
    />

    {/* Shop / Categories page */}
    <Route path="/categories" element={<Categories />} />

    {/* Product categories */}
    <Route path="/saree" element={<SareePage />} />
    <Route path="/kurta" element={<KurtaPage />} />
    <Route path="/jeans" element={<JeansPage />} />
    <Route path="/kurtasets" element={<KurtaSetsPage />} />
    <Route path="/lehenga" element={<LehengaPage />} />
    <Route path="/tshirt" element={<TshirtPage />} />
    <Route path="/dress" element={<DressPage />} />

    {/* Other pages */}
    <Route path="/cart" element={<CartPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/product/:id" element={<ProductDetail />} />
    <Route path="/checkout" element={<CheckoutPage />} />
    <Route path="/my-orders" element={<MyOrders />} />
    <Route path="/customize/:id" element={<CustomizePage />} />
    <Route
      path="/my-customizations"
      element={<MyCustomizations />}
    />
  </Routes>
</Router>

      </CartProvider>
    </AuthProvider>
  );
}

export default App;
