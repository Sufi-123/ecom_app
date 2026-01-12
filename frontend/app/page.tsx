"use client";

import { useState } from 'react';

export default function HomePage() {
  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Send data to NestJS backend
      const response = await fetch('http://localhost:3000/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include', 
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("Enquiry sent to database!");
        setFormData({ userName: "", email: "", message: "" });
      } else {
        alert("Failed to send. Check if backend is running.");
      }
    } catch (error) {
      console.error("Error sending enquiry:", error);
      alert("Network error. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-10 bg-gray-50 min-h-screen text-black">
      <h1 className="text-3xl font-bold mb-6 text-center">Contact Our Shop</h1>

      <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-6 rounded shadow-md">
        <div className="mb-4">
          <label className="block mb-1 font-medium">Name</label>
          <input
            type="text"
            className="w-full border p-2 rounded"
            value={formData.userName}
            onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            className="w-full border p-2 rounded"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Message</label>
          <textarea
            className="w-full border p-2 rounded"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded text-white ${loading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'}`}
        >
          {loading ? "Sending..." : "Send Enquiry"}
        </button>
      </form>

      <div className="text-center mt-10 p-4 border-t">
        <p className="text-sm text-gray-500 mb-2">Are you the store owner?</p>
        <a
          href="http://localhost:3000/admin"
          target="_blank"
          className="bg-gray-800 text-white px-4 py-2 rounded text-sm hover:bg-black transition-colors"
        >
          Login to Admin Panel
        </a>
      </div>
    </div>
  );
}
