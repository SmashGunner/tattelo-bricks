import React from "react";
import { Routes, Route } from "react-router-dom";
import AppNavbar from "./components/AppNavbar";
import AdminNavbar from "./components/AdminNavbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import BrickDetails from "./pages/BrickDetails";
import Cart from "./pages/Cart";
import Order from "./pages/Order";
import AdminDashboard from "./pages/AdminDashboard";

export default function App() {
  return (
    <>
      <AppNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/brick/:id" element={<BrickDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order" element={<Order />} />
        <Route
          path="/admin/dashboard"
          element={
            <>
              <AdminNavbar />
              <AdminDashboard />
            </>
          }
        />
      </Routes>
      <Footer />
    </>
  );
}
