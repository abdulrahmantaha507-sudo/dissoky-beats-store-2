import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AudioPlayer from "./components/AudioPlayer";
import Home from "./pages/Home";
import BeatStore from "./pages/BeatStore";
import BeatDetails from "./pages/BeatDetails";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import { AudioProvider } from "./contexts/AudioContext";
import { CartProvider } from "./contexts/CartContext";

export default function App() {
  return (
    <Router>
      <AudioProvider>
        <CartProvider>
          <div className="min-h-screen bg-brand-black text-brand-accent selection:bg-brand-accent selection:text-brand-black">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/beats" element={<BeatStore />} />
                <Route path="/beat/:id" element={<BeatDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/admin" element={<AdminDashboard />} />
              </Routes>
            </main>
            <Footer />
            <AudioPlayer />
            <Toaster position="top-center" theme="dark" richColors />
          </div>
        </CartProvider>
      </AudioProvider>
    </Router>
  );
}
