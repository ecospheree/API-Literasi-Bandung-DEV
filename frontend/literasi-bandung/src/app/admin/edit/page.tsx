"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { fetchPlaceBySlug, updatePlace, uploadImage } from "@/lib/fetcher";
import toast from "react-hot-toast";
import WithAuth from "@/components/admin/WithAuth";
import "@/styles/admin.css";

function EditPlaceInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug") as string;
  
  const [loading, setLoading] = useState(true);
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [openingTime, setOpeningTime] = useState("08:00");
  const [closingTime, setClosingTime] = useState("17:00");
  const [id, setId] = useState<number | null>(null);
  const [form, setForm] = useState({
    name: "", category: "Toko Buku", address: "", hours: "", image: "", description: "", lat: -6.9175, lng: 107.6191
  });

  useEffect(() => {
    if (slug) {
      fetchPlaceBySlug(slug).then((data) => {
        if (data) {
          setId(data.id);
          setForm({
            name: data.name,
            category: data.category,
            address: data.address,
            hours: data.hours || "",
            image: data.image,
            description: data.description,
            lat: data.lat,
            lng: data.lng,
          });
          if (data.hours) {
            const parts = data.hours.split("-").map(s => s.trim());
            if (parts.length === 2) {
              setOpeningTime(parts[0]);
              setClosingTime(parts[1]);
            }
          }
        }
        setLoading(false);
      }).catch(() => {
        toast.error("Gagal memuat data tempat");
        setLoading(false);
      });
    }
  }, [slug]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    setLoadingSubmit(true);
    try {
      let imageUrl = form.image;
      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
      }
      const finalForm = { ...form, image: imageUrl, hours: `${openingTime} - ${closingTime}` };
      await updatePlace(id, finalForm);
      toast.success("Berhasil mengubah tempat!");
      router.push("/admin/dashboard");
    } catch (e: unknown) {
      toast.error((e instanceof Error ? e.message : null) || "Gagal menyimpan perubahan");
    } finally {
      setLoadingSubmit(false);
    }
  };

  if (loading) return <div className="admin-container">Loading data...</div>;

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1 className="admin-title">Edit Tempat Literasi</h1>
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
              <option>Ruang Diskusi</option>
              <option>Ruang Literasi & Seni</option>
              <option>Taman Bacaan Masyarakat</option>
            </select>
          </div>
          <div><label>Alamat</label><input type="text" className="admin-input" required value={form.address} onChange={e => setForm({...form, address: e.target.value})} /></div>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
            <div style={{ flex: 1 }}><label>Jam Buka</label><input type="time" className="admin-input" required value={openingTime} onChange={e => setOpeningTime(e.target.value)} /></div>
            <div style={{ paddingBottom: '0.75rem', fontWeight: 'bold' }}>-</div>
            <div style={{ flex: 1 }}><label>Jam Tutup</label><input type="time" className="admin-input" required value={closingTime} onChange={e => setClosingTime(e.target.value)} /></div>
          </div>

          <div>
            <label>Unggah Gambar Baru (Kosongkan jika tidak ingin mengubah)</label>
            <input type="file" className="admin-input" accept="image/*" onChange={e => {
              if (e.target.files && e.target.files.length > 0) setImageFile(e.target.files[0]);
            }} />
            {form.image && !imageFile && <div style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: '#64748b' }}>Gambar saat ini: <a href={form.image} target="_blank" rel="noreferrer">Lihat</a></div>}
          </div>

          <div><label>Deskripsi</label><textarea className="admin-input" rows={3} value={form.description} onChange={e => setForm({...form, description: e.target.value})}></textarea></div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ flex: 1 }}><label>Latitude</label><input type="number" step="any" className="admin-input" required value={form.lat} onChange={e => setForm({...form, lat: parseFloat(e.target.value)})} /></div>
            <div style={{ flex: 1 }}><label>Longitude</label><input type="number" step="any" className="admin-input" required value={form.lng} onChange={e => setForm({...form, lng: parseFloat(e.target.value)})} /></div>
          </div>
          <button type="submit" className="admin-btn" disabled={loadingSubmit}>{loadingSubmit ? 'Menyimpan...' : 'Simpan Perubahan'}</button>
        </form>
      </div>
    </div>
  );
}

function EditPlace() {
  return (
    <Suspense fallback={<div className="admin-container">Memuat modul Edit...</div>}>
      <EditPlaceInner />
    </Suspense>
  );
}

export default WithAuth(EditPlace);
