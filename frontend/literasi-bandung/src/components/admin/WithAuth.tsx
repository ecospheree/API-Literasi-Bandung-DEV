"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function WithAuth<P extends object>(WrappedComponent: React.ComponentType<P>) {
  return function ProtectedRoute(props: P) {
    const router = useRouter();
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
      const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : null;
      if (!token) {
        router.push("/admin/login");
      } else {
        setIsAuthenticated(true);
      }
    }, [router]);

    if (!isAuthenticated) {
      return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
          <div style={{ color: '#3b82f6', fontWeight: 600, fontSize: '1.25rem' }}>Mengakses Ruang Kontrol...</div>
        </div>
      );
    }

    return <WrappedComponent {...props} />;
  };
}
