import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Contact from './pages/Contact';
import Reservations from './pages/Reservations';
import './App.css';
import DashboardLayout from './pages/Dashboard/DashboardLayout';
import Orders from './pages/Dashboard/Orders';
import MenuManagement from './pages/Dashboard/MenuManagement';
import DashboardReservations from './pages/Dashboard/Reservations';
import { SignedIn, SignedOut, RedirectToSignIn, useUser } from '@clerk/clerk-react';
import SingleItem from './pages/SingleItem';
import AddEditRecipe from './pages/Dashboard/AddEditRecipe';
import Users from './pages/Dashboard/Users';
import { CartProvider, useCart } from './context/CartContext';
import Cart from './pages/Cart';
import ScrollToTop from './components/ScrollToTop';
import ProtectedRoute from './components/ProtectedRoute';
import Checkout from './pages/Checkout';
import MyOrders from './pages/MyOrders';
import MyReservations from './pages/MyReservation';
import EditRecipe from './pages/Dashboard/EditRecipe';
import ContactMessages from './pages/Dashboard/ContactMessages';
const AppContent = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { cartCount } = useCart();
  const { isSignedIn } = useUser();
 const Navigate = useNavigate();
  const Layout = ({ children }) => (
    <>
      <Header
        cartCount={cartCount}
        setSearchTerm={setSearchTerm}
      />
      {children}
      <Footer />
    </>
  );

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/home" element={<Layout><Home /></Layout>} />
        <Route path="/menu" element={<Layout><Menu searchTerm={searchTerm} /></Layout>} />
        <Route path="/menu/:id" element={<Layout><SingleItem /></Layout>} />
        <Route path="/about" element={<Layout><About /></Layout>} />
        <Route path="/contact" element={<Layout><Contact /></Layout>} />
        <Route path="/reservations" element={<Layout><Reservations /></Layout>} />
        <Route path="/cart" element={<Layout><Cart /></Layout>} />
        <Route path="/my-orders" element={<Layout><MyOrders /></Layout>} />
        <Route path="/my-reservations" element={<Layout><MyReservations /></Layout>} />

        <Route path="/checkout" element={<Layout><Checkout /></Layout>} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute adminOnly={true}>
            <DashboardLayout />
          
            </ProtectedRoute>
          }
        >
          <Route index element={<MenuManagement />} />
          <Route path="orders" element={<Orders />} />
          <Route path="users" element={<Users />} />
          <Route path="add" element={<AddEditRecipe />} />
          <Route path="reservations" element={<DashboardReservations />} />
          <Route path="edit-recipe/:id" element={<EditRecipe />} />
          <Route path="contact-messages" element={<ContactMessages />} />
        </Route>
        <Route path="/dashboard/*" element={
          !isSignedIn ? <RedirectToSignIn /> : <Navigate to="/" replace />
        } />
      </Routes>
    </>
  );
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-light">
        <CartProvider>
          <AppContent />
        </CartProvider>
      </div>
    </Router>
  );
}

export default App;