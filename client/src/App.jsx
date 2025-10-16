import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ThemeToggle from "@/components/ThemeToggle";
import Home from "@/pages/Home";
import Dresses from "@/pages/Dresses";
import Contact from "@/pages/Contact";
import Admin from "@/pages/Admin";

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-pink-50 dark:bg-gray-900 transition-colors">
        {/* Navbar */}
        <nav className="flex justify-between items-center p-4 shadow-md bg-white/70 dark:bg-gray-800/70 backdrop-blur-md">
          <h1 className="font-bold text-lg text-pink-600 dark:text-pink-300">
            Vismita Boutique
          </h1>
          <div className="flex gap-4 items-center">
            <Link to="/" className="hover:text-pink-500">Home</Link>
            <Link to="/dresses" className="hover:text-pink-500">Dresses</Link>
            <Link to="/contact" className="hover:text-pink-500">Contact</Link>
            <Link to="/admin" className="hover:text-pink-500">Admin</Link>
            <ThemeToggle />
          </div>
        </nav>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dresses" element={<Dresses />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="text-center py-4 text-sm text-gray-600 dark:text-gray-400">
          © {new Date().getFullYear()} Vismita Boutique & Fashion
        </footer>
      </div>
    </Router>
  );
}

export default App;
