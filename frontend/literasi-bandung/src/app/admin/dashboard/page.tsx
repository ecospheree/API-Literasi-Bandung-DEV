"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchPlacesPaged, deletePlace } from "@/lib/fetcher";
import type { LiteracyPlace } from "@/types";
import toast from "react-hot-toast";
import WithAuth from "@/components/admin/WithAuth";
import "@/styles/admin.css";

function AdminDashboard() {
  const router = useRouter();
  const [places, setPlaces] = useState<LiteracyPlace[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    loadPlaces(page);
  }, [page]);

  const loadPlaces = async (targetPage: number) => {
    try {
      const data = await fetchPlacesPaged(targetPage, 10);
      setPlaces(data.content);
      setTotalPages(data.totalPages);
    } catch (e) {
      console.error(e);
      toast.error("Gagal memuat data paginasi", { id: "error-load" });
    } finally {
      setLoading(false);
    }
  };

  const executeDelete = async (id: number, toastId: string) => {
    toast.dismiss(toastId);
    try {
      await deletePlace(id);
      toast.success("Tempat literasi berhasil dihapus");
      loadPlaces(page);
    } catch (e) {
      toast.error("Gagal menghapus tempat");
    }
  };

  const handleDelete = (id: number) => {
    toast((t) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <span style={{ fontWeight: 600 }}>Yakin ingin menghapus tempat ini?</span>
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
          <button className="admin-btn admin-btn--danger" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => executeDelete(id, t.id)}>Hapus</button>
          <button className="admin-btn" style={{ background: '#64748b', padding: '0.4rem 0.8rem', fontSize: '0.8rem', boxShadow: 'none' }} onClick={() => toast.dismiss(t.id)}>Batal</button>
        </div>
      </div>
    ), { duration: 5000 });
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    toast.success("Berhasil Logout");
    router.push("/admin/login");
  };

  if (loading) return <div className="admin-container">Loading...</div>;

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1 className="admin-title">Kelola Tempat Literasi</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="admin-btn" onClick={() => router.push("/admin/tambah")}>+ Tambah Tempat</button>
          <button className="admin-btn admin-btn--danger" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="admin-card admin-card--wide">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Nama Tempat</th>
              <th>Kategori</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {places.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="admin-btn" style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem', background: '#3b82f6' }} onClick={() => router.push(`/admin/edit?slug=${p.slug}`)}>Edit</button>
                    <button className="admin-btn admin-btn--danger" style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem' }} onClick={() => handleDelete(p.id)}>Hapus</button>
                  </div>
                </td>
              </tr>
            ))}
            {places.length === 0 && (
              <tr><td colSpan={3} style={{ textAlign: "center" }}>Belum ada data</td></tr>
            )}
          </tbody>
        </table>
        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', padding: '1rem 0 0', borderTop: '1px solid #e2e8f0' }}>
            <button 
              className="admin-btn" 
              style={{ background: '#64748b', padding: '0.5rem 1rem', fontSize: '0.875rem' }} 
              disabled={page === 0} 
              onClick={() => setPage(page - 1)}>
              &laquo; Sebelumnya
            </button>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#475569' }}>
              Halaman {page + 1} dari {totalPages}
            </span>
            <button 
              className="admin-btn" 
              style={{ background: '#64748b', padding: '0.5rem 1rem', fontSize: '0.875rem' }} 
              disabled={page >= totalPages - 1} 
              onClick={() => setPage(page + 1)}>
              Berikutnya &raquo;
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default WithAuth(AdminDashboard);
