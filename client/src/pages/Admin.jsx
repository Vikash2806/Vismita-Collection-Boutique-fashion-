import { useState } from "react";
import AdminLogin from "@/components/AdminLogin";
import AdminDashboard from "@/components/AdminDashboard";

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("admin-auth") === "true"
  );

  const handleLogin = (password) => {
    if (password === "vismita@admin") {
      setIsLoggedIn(true);
      localStorage.setItem("admin-auth", "true");
    } else {
      alert("Incorrect password 😅");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin-auth");
    setIsLoggedIn(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex justify-center items-center">
      {!isLoggedIn ? (
        <AdminLogin onLogin={handleLogin} />
      ) : (
        <AdminDashboard onLogout={handleLogout} />
      )}
    </div>
  );
}
