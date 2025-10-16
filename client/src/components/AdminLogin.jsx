import { useState } from "react";

export default function AdminLogin({ onLogin }) {
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(password);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg w-80 text-center"
    >
      <h2 className="text-2xl font-semibold mb-4">Admin Login</h2>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter password"
        className="w-full px-4 py-2 border rounded-lg focus:outline-none dark:bg-gray-700 dark:text-white"
      />
      <button
        type="submit"
        className="mt-4 w-full bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-lg"
      >
        Login
      </button>
    </form>
  );
}
