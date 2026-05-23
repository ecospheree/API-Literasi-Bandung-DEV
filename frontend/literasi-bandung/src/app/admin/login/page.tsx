"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { API_BASE_URL } from "@/lib/constants";
import toast from "react-hot-toast";
import "@/styles/admin.css";

export default function AdminLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      if (!res.ok) throw new Error("Username atau password salah");
      
      const data = await res.json();
      localStorage.setItem("admin_token", data.token);
      toast.success("Berhasil masuk!");
      router.push("/admin/dashboard");
    } catch (err: unknown) {
      toast.error((err instanceof Error ? err.message : null) || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-container" style={{ display: "flex", alignItems: "center" }}>
      <div className="admin-card">
        <h1 className="admin-title" style={{ textAlign: "center", marginBottom: "1.5rem" }}>Admin Login</h1>
        <form onSubmit={handleLogin} className="admin-form">
          <div>
            <label>Username</label>
            <input 
              type="text" 
              className="admin-input" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required 
            />
          </div>
          <div>
            <label>Password</label>
            <input 
              type="password" 
              className="admin-input" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          <button type="submit" className="admin-btn" disabled={loading}>
            {loading ? "Loading..." : "Masuk"}
          </button>
        </form>
      </div>
    </div>
  );
}
