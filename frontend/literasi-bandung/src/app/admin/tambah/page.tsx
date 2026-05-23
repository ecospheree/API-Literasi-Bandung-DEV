"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createPlace, uploadImage } from "@/lib/fetcher";
import toast from "react-hot-toast";
import WithAuth from "@/components/admin/WithAuth";
import "@/styles/admin.css";

function TambahPlace() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [openingTime, setOpeningTime] = useState("08:00");
  const [closingTime, setClosingTime] = useState("17:00");

  const [form, setForm] = useState({
    name: "", category: "Toko Buku", address: "", hours: "", image: "", description: "", lat: -6.9175, lng: 107.6191
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      let imageUrl = form.image;
      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
      }
      const finalForm = { ...form, image: imageUrl, hours: `${openingTime} - ${closingTime}` };
      await createPlace(finalForm);
      toast.success("Berhasil menambahkan tempat!");
      router.push("/admin/dashboard");
    } catch (e: unknown) {
      toast.error((e instanceof Error ? e.message : null) || "Gagal menyimpan data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1 className="admin-title">Tambah Tempat Literasi</h1>
        <button className="admin-btn" style={{ background: '#64748b' }} onClick={() => router.back()}>Kembali</button>
      </div>

      <div className="admin-card">
        <form onSubmit={handleSubmit} className="admin-form">
          <div><label>Nama Tempat</label><input type="text" className="admin-input" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} /></div>
          <div>
            <label>Kategori</label>
            <select className="admin-input" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
              <option>Perpustakaan</option>
              <option>Toko Buku</option>
              <option>Taman Bacaan</option>
              <option>Book Cafe</option>
            </select>
          </div>
          <div><label>Alamat</label><input type="text" className="admin-input" required value={form.address} onChange={e => setForm({...form, address: e.target.value})} /></div>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
            <div style={{ flex: 1 }}><label>Jam Buka</label><input type="time" className="admin-input" required value={openingTime} onChange={e => setOpeningTime(e.target.value)} /></div>
            <div style={{ paddingBottom: '0.75rem', fontWeight: 'bold' }}>-</div>
            <div style={{ flex: 1 }}><label>Jam Tutup</label><input type="time" className="admin-input" required value={closingTime} onChange={e => setClosingTime(e.target.value)} /></div>
          </div>

          <div>
            <label>Unggah Gambar</label>
            <input type="file" className="admin-input" accept="image/*" onChange={e => {
              if (e.target.files && e.target.files.length > 0) setImageFile(e.target.files[0]);
            }} />
          </div>

          <div><label>Deskripsi</label><textarea className="admin-input" rows={3} value={form.description} onChange={e => setForm({...form, description: e.target.value})}></textarea></div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ flex: 1 }}><label>Latitude</label><input type="number" step="any" className="admin-input" required value={form.lat} onChange={e => setForm({...form, lat: parseFloat(e.target.value)})} /></div>
            <div style={{ flex: 1 }}><label>Longitude</label><input type="number" step="any" className="admin-input" required value={form.lng} onChange={e => setForm({...form, lng: parseFloat(e.target.value)})} /></div>
          </div>
          <button type="submit" className="admin-btn" disabled={loading}>{loading ? 'Menyimpan...' : 'Simpan'}</button>
        </form>
      </div>
    </div>
  );
}

export default WithAuth(TambahPlace);
