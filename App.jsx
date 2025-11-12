import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/HomePage";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
import LoginPage from "./pages/LoginPage";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import PrivateRoute from "./components/PrivateRoute";
import { AuthProvider, useAuth } from "./context/AuthContext";

function Layout() {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? <Navbar /> : null;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout />
        <Routes>
          {/* Public Route */}
          <Route path="/" element={<LoginPage />} />

          {/* Protected Routes */}
          <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} />
          <Route path="/product/:id" element={<PrivateRoute><ProductDetails /></PrivateRoute>} />
          <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
          <Route path="/productList" element={<PrivateRoute><ProductList /></PrivateRoute>} />
          <Route path="/cart" element={<PrivateRoute><Cart /></PrivateRoute>} />

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
