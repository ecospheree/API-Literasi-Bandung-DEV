"use client";

import React, { useCallback, useState } from "react";
import { ChoiceGroup, MonthGrid } from "./SensusShared";
import { SHEET_URL_PERPUS } from "@/lib/constants";

// ─── Form state type ──────────────────────────────────────────────────────────
type PerpusState = {
  // A
  namaPerpus: string; namaWakil: string; kontakWa: string; alamat: string; usiaPerpus: string;
  // B
  eventMei: string; eventJuni: string; eventJuli: string; eventAgustus: string;
  eventSeptember: string; eventOktober: string; eventNovember: string; eventDesember: string;
  eventBelumPasti: string; potensiKolaborasi: string; eventKolaborasi: string;
  // C – festival
  pendapatFestival: string; waktuFestival: string;
  partisipasiFestival: string[]; temaFestival: string[]; catatanFestival: string;
  // C – website
  pendapatWebsite: string; fiturWebsite: string[];
  kontribusiWebsite: string; catatanWebsite: string;
  // D – iuran
  pendapatIuran: string; skemaIuran: string; nominalIuran: string;
  peruntukanIuran: string[]; catatanIuran: string;
  // E – diskusi
  topikDiskusi: string[]; topikLain: string;
  temaWorkshop: string[]; workshopLain: string; formatPelatihan: string;
  // F – kumpul
  tuanRumahBulan: string[]; catatanKumpul: string;
  // G
  harapan: string; ideProgram: string; pesanLain: string;
};

const INIT: PerpusState = {
  namaPerpus:"", namaWakil:"", kontakWa:"", alamat:"", usiaPerpus:"",
  eventMei:"", eventJuni:"", eventJuli:"", eventAgustus:"",
  eventSeptember:"", eventOktober:"", eventNovember:"", eventDesember:"",
  eventBelumPasti:"", potensiKolaborasi:"", eventKolaborasi:"",
  pendapatFestival:"", waktuFestival:"",
  partisipasiFestival:[], temaFestival:[], catatanFestival:"",
  pendapatWebsite:"", fiturWebsite:[], kontribusiWebsite:"", catatanWebsite:"",
  pendapatIuran:"", skemaIuran:"", nominalIuran:"",
  peruntukanIuran:[], catatanIuran:"",
  topikDiskusi:[], topikLain:"", temaWorkshop:[], workshopLain:"", formatPelatihan:"",
  tuanRumahBulan:[], catatanKumpul:"",
  harapan:"", ideProgram:"", pesanLain:"",
};

// ─── SensusPerpusForm ───────────────────────────────────────────────────────────
interface Props { onSuccess: (msg: string) => void; }

export default function SensusPerpusForm({ onSuccess }: Props) {
  const [form, setForm]       = useState<PerpusState>(INIT);
  const [errors, setErrors]   = useState<Partial<Record<keyof PerpusState, string>>>({});
  const [loading, setLoading] = useState(false);

  // Generic text/textarea
  const handleText = (name: string, value: string) =>
    setForm((p) => ({ ...p, [name]: value }));

  // Choice (radio = string, checkbox = string[])
  const handleChoice = (name: string, value: string | string[]) =>
    setForm((p) => ({ ...p, [name]: value }));

  const validate = () => {
    const e: Partial<Record<keyof PerpusState, string>> = {};
    if (!form.namaPerpus.trim()) e.namaPerpus = "Wajib diisi";
    if (!form.namaWakil.trim())  e.namaWakil  = "Wajib diisi";
    if (!form.kontakWa.trim())   e.kontakWa   = "Wajib diisi";
    if (!form.pendapatFestival)  e.pendapatFestival = "Pilih salah satu";
    if (!form.pendapatWebsite)   e.pendapatWebsite  = "Pilih salah satu";
    if (!form.pendapatIuran)     e.pendapatIuran    = "Pilih salah satu";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await fetch(SHEET_URL_PERPUS, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      setForm(INIT);
      onSuccess("Respons dari perpustakaan Anda telah berhasil dicatat. Hasil kompilasi akan dibagikan kepada seluruh anggota setelah periode pengisian ditutup.");
    } catch (err: any) {
      alert(`Gagal mengirim: ${err?.message || "Terjadi kesalahan"}. Periksa koneksi atau hubungi admin.`);
    } finally {
      setLoading(false);
    }
  }, [form, onSuccess]); // eslint-disable-line react-hooks/exhaustive-deps

  const monthValues: Record<string, string> = {
    eventMei: form.eventMei, eventJuni: form.eventJuni, eventJuli: form.eventJuli,
    eventAgustus: form.eventAgustus, eventSeptember: form.eventSeptember,
    eventOktober: form.eventOktober, eventNovember: form.eventNovember, eventDesember: form.eventDesember,
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <p className="sensus-required-note"><span className="dot-req">*</span> Pertanyaan bertanda bintang wajib diisi</p>

      {/* ── A: Identitas ── */}
      <div className="s-section">
        <div className="s-section-header">
          <div className="s-section-badge">A</div>
          <div><div className="s-section-title">Identitas Perpustakaan</div><div className="s-section-desc">Data dasar untuk keperluan administrasi asosiasi</div></div>
        </div>
        <div className="s-body">
          <div className="s-q">
            <label className="s-q-label">Nama perpustakaan <span className="req">*</span></label>
            <input className="s-input" type="text" placeholder="Contoh: Pojok Baca Cibeunying"
              value={form.namaPerpus} onChange={e => handleText("namaPerpus", e.target.value)} />
            {errors.namaPerpus && <span className="s-field-error">{errors.namaPerpus}</span>}
          </div>
          <div className="s-grid-2">
            <div className="s-q">
              <label className="s-q-label">Nama perwakilan pengisi <span className="req">*</span></label>
              <input className="s-input" type="text" placeholder="Nama lengkap"
                value={form.namaWakil} onChange={e => handleText("namaWakil", e.target.value)} />
              {errors.namaWakil && <span className="s-field-error">{errors.namaWakil}</span>}
            </div>
            <div className="s-q">
              <label className="s-q-label">Nomor kontak (WhatsApp) <span className="req">*</span></label>
              <input className="s-input" type="tel" placeholder="08xxxxxxxxxx"
                value={form.kontakWa} onChange={e => handleText("kontakWa", e.target.value)} />
              {errors.kontakWa && <span className="s-field-error">{errors.kontakWa}</span>}
            </div>
          </div>
          <div className="s-q">
            <label className="s-q-label">Alamat / lokasi perpustakaan</label>
            <input className="s-input" type="text" placeholder="Kelurahan, kecamatan, atau patokan lokasi"
              value={form.alamat} onChange={e => handleText("alamat", e.target.value)} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Sudah berapa lama perpustakaan ini aktif?</label>
            <ChoiceGroup name="usiaPerpus" type="radio"
              options={["Kurang dari 1 tahun","1–3 tahun","3–5 tahun","Lebih dari 5 tahun"]}
              checked={form.usiaPerpus} onChange={handleChoice} />
          </div>
        </div>
      </div>

      {/* ── B: Agenda ── */}
      <div className="s-section">
        <div className="s-section-header">
          <div className="s-section-badge navy-light">B</div>
          <div><div className="s-section-title">Agenda Kegiatan 2026</div><div className="s-section-desc">Pendataan rencana event Mei–Desember 2026 dan potensi kolaborasi</div></div>
        </div>
        <div className="s-body">
          <div className="s-q">
            <label className="s-q-label">Rencana kegiatan per bulan <span className="req">*</span></label>
            <p className="s-q-hint">Isi nama/jenis kegiatan. Kosongkan jika belum ada rencana di bulan tersebut.</p>
            <MonthGrid values={monthValues} onChange={handleText} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Rencana kegiatan yang belum pasti waktunya</label>
            <textarea className="s-textarea" placeholder="Tuliskan nama/jenis kegiatan yang belum tahu jadwalnya..."
              value={form.eventBelumPasti} onChange={e => handleText("eventBelumPasti", e.target.value)} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Apakah ada event yang berpotensi dikolaborasikan?</label>
            <ChoiceGroup name="potensiKolaborasi" type="radio"
              options={["Ya, ada — akan saya sebutkan di bawah","Belum ada rencana, tapi terbuka untuk kolaborasi","Belum ada rencana saat ini"]}
              checked={form.potensiKolaborasi} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Jika ada, sebutkan event yang bisa dikolaborasikan</label>
            <textarea className="s-textarea" placeholder="Nama event, jadwal perkiraan, kebutuhan kolaborasi..."
              value={form.eventKolaborasi} onChange={e => handleText("eventKolaborasi", e.target.value)} />
          </div>
        </div>
      </div>

      {/* ── C: Wacana Bersama ── */}
      <div className="s-section">
        <div className="s-section-header">
          <div className="s-section-badge gold">C</div>
          <div><div className="s-section-title">Wacana Bersama</div><div className="s-section-desc">Dua inisiatif yang sedang digagas untuk jejaring literasi Bandung</div></div>
        </div>

        {/* Festival */}
        <div className="s-wacana-card">
          <div className="s-wacana-inner">
            <div className="s-wacana-tag">✦ Wacana 1</div>
            <div className="s-wacana-title"><em>Festival Literasi</em> Bandung</div>
            <div className="s-wacana-desc">Festival literasi skala kota, direncanakan sekitar September–Oktober 2026.</div>
          </div>
        </div>
        <div className="s-body" style={{marginBottom:"1rem"}}>
          <div className="s-q">
            <label className="s-q-label">Pendapat Anda tentang Festival Literasi Bandung <span className="req">*</span></label>
            {errors.pendapatFestival && <span className="s-field-error">{errors.pendapatFestival}</span>}
            <ChoiceGroup name="pendapatFestival" type="radio"
              options={["Sangat mendukung — ini sangat dibutuhkan","Mendukung — tapi perlu perencanaan yang matang","Netral — masih perlu diskusi","Kurang setuju — terlalu ambisius","Tidak setuju"]}
              checked={form.pendapatFestival} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Waktu penyelenggaraan yang paling ideal</label>
            <ChoiceGroup name="waktuFestival" type="radio"
              options={["September (awal bulan)","September (akhir bulan)","Oktober (awal bulan)","Oktober (akhir bulan)","Fleksibel"]}
              checked={form.waktuFestival} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Bentuk partisipasi yang bisa diberikan</label>
            <ChoiceGroup name="partisipasiFestival" type="checkbox" square grid
              options={["Stand / booth pameran buku","Penyelenggaraan sesi diskusi","Workshop / kelas literasi","Pertunjukan / penampilan seni","Penyediaan relawan panitia","Promosi & penyebaran informasi","Dukungan logistik / tempat","Penggalangan sponsor lokal"]}
              checked={form.partisipasiFestival} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Tema festival yang paling relevan</label>
            <ChoiceGroup name="temaFestival" type="checkbox" square grid
              options={["Literasi anak & remaja","Penulis & penerbit lokal","Sastra & puisi","Komik & zine","Literasi digital & media","Buku & budaya lokal Sunda","Diskusi isu sosial & kota","Bazar & pertukaran buku"]}
              checked={form.temaFestival} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Catatan atau saran terkait festival</label>
            <textarea className="s-textarea" placeholder="Hal yang perlu diperhatikan, kekhawatiran, atau usulan..."
              value={form.catatanFestival} onChange={e => handleText("catatanFestival", e.target.value)} />
          </div>
        </div>

        {/* Website */}
        <div className="s-wacana-card" style={{marginTop:"1rem"}}>
          <div className="s-wacana-inner">
            <div className="s-wacana-tag">✦ Wacana 2</div>
            <div className="s-wacana-title"><em>Website Literasi</em> Bandung</div>
            <div className="s-wacana-desc">Portal digital bersama untuk ekosistem literasi Bandung.</div>
          </div>
        </div>
        <div className="s-body" style={{marginTop:"1rem"}}>
          <div className="s-q">
            <label className="s-q-label">Pendapat Anda tentang Website Literasi Bandung <span className="req">*</span></label>
            {errors.pendapatWebsite && <span className="s-field-error">{errors.pendapatWebsite}</span>}
            <ChoiceGroup name="pendapatWebsite" type="radio"
              options={["Sangat mendukung — sudah lama dibutuhkan","Mendukung — dengan pengelolaan yang jelas","Netral — perlu diskusi","Kurang setuju saat ini"]}
              checked={form.pendapatWebsite} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Fitur yang paling penting</label>
            <ChoiceGroup name="fiturWebsite" type="checkbox" square grid
              options={["Direktori perpustakaan & komunitas","Kalender event literasi","Berita & artikel literasi","Katalog buku / koleksi bersama","Forum diskusi / komunitas online","Profil penulis & pegiat literasi lokal","Info donasi buku","Rekomendasi bacaan"]}
              checked={form.fiturWebsite} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Kesediaan berkontribusi pada pengelolaan website</label>
            <ChoiceGroup name="kontribusiWebsite" type="radio"
              options={["Bersedia mengelola konten untuk profil perpustakaan kami","Bersedia membantu pengelolaan konten umum","Bersedia secara teknis (desain / pengembangan)","Mendukung tapi tidak bisa terlibat langsung"]}
              checked={form.kontribusiWebsite} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Catatan atau saran terkait website</label>
            <textarea className="s-textarea" placeholder="Masukan, kekhawatiran, atau usulan fitur lain..."
              value={form.catatanWebsite} onChange={e => handleText("catatanWebsite", e.target.value)} />
          </div>
        </div>
      </div>

      {/* ── D: Iuran ── */}
      <div className="s-section">
        <div className="s-section-header">
          <div className="s-section-badge">D</div>
          <div><div className="s-section-title">Iuran Keanggotaan</div><div className="s-section-desc">Pendapat mengenai rencana pengadaan iuran asosiasi</div></div>
        </div>
        <div className="s-body">
          <div className="s-q">
            <label className="s-q-label">Pendapat Anda tentang pengadaan iuran <span className="req">*</span></label>
            {errors.pendapatIuran && <span className="s-field-error">{errors.pendapatIuran}</span>}
            <ChoiceGroup name="pendapatIuran" type="radio"
              options={["Sangat setuju — iuran perlu segera ditetapkan","Setuju — dengan syarat manfaat iuran jelas","Netral — perlu diskusi lebih lanjut","Kurang setuju saat ini","Tidak setuju"]}
              checked={form.pendapatIuran} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Skema penarikan iuran</label>
            <ChoiceGroup name="skemaIuran" type="radio"
              options={["Bulanan — lebih ringan dan fleksibel","Tahunan — lebih praktis, sekali bayar","Keduanya bisa, pilihan anggota","Sukarela / tidak ada nominal tetap"]}
              checked={form.skemaIuran} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Nominal yang dianggap wajar</label>
            <ChoiceGroup name="nominalIuran" type="radio"
              options={["Rp 10.000–25.000 / bulan","Rp 25.000–50.000 / bulan","Rp 50.000–100.000 / bulan","Disesuaikan kemampuan"]}
              checked={form.nominalIuran} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Iuran sebaiknya digunakan untuk</label>
            <ChoiceGroup name="peruntukanIuran" type="checkbox" square grid
              options={["Dana operasional kegiatan bersama","Subsidi workshop / pelatihan","Dana darurat / bantuan anggota","Dana Festival Literasi","Pengembangan website literasi","Pembelian koleksi bersama"]}
              checked={form.peruntukanIuran} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Catatan atau saran terkait iuran</label>
            <textarea className="s-textarea" placeholder="Pendapat atau usulan lainnya..."
              value={form.catatanIuran} onChange={e => handleText("catatanIuran", e.target.value)} />
          </div>
        </div>
      </div>

      {/* ── E: Diskusi & Workshop ── */}
      <div className="s-section">
        <div className="s-section-header">
          <div className="s-section-badge navy-light">E</div>
          <div><div className="s-section-title">Topik Diskusi & Pelatihan</div><div className="s-section-desc">Kebutuhan konten untuk forum dan workshop asosiasi</div></div>
        </div>
        <div className="s-body">
          <div className="s-q">
            <label className="s-q-label">Topik diskusi yang paling dibutuhkan <span className="req">*</span></label>
            <p className="s-q-hint">Pilih semua yang relevan</p>
            <ChoiceGroup name="topikDiskusi" type="checkbox" square grid
              options={["Manajemen koleksi buku","Pendanaan & fundraising","Promosi & media sosial","Manajemen komunitas & relawan","Literasi anak & remaja","Digitalisasi perpustakaan","Keberlanjutan program","Legalitas & perizinan","Kolaborasi sekolah / kampus","Pengelolaan donasi buku"]}
              checked={form.topikDiskusi} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Usulan topik diskusi lain</label>
            <input className="s-input" type="text" placeholder="Topik yang belum tercantum..."
              value={form.topikLain} onChange={e => handleText("topikLain", e.target.value)} />
          </div>
          <div className="s-q-divider" />
          <div className="s-q">
            <label className="s-q-label">Tema pelatihan / workshop yang paling dibutuhkan <span className="req">*</span></label>
            <p className="s-q-hint">Pilih semua yang relevan</p>
            <ChoiceGroup name="temaWorkshop" type="checkbox" square grid
              options={["Storytelling & event literasi","Desain konten visual","Menulis proposal & grant","Sistem katalogisasi digital","Manajemen keuangan sederhana","Fasilitasi diskusi komunitas","Bercerita untuk anak","Pembuatan konten video / reels"]}
              checked={form.temaWorkshop} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Usulan tema pelatihan lain</label>
            <input className="s-input" type="text" placeholder="Tema yang belum tercantum..."
              value={form.workshopLain} onChange={e => handleText("workshopLain", e.target.value)} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Format pelatihan yang disukai</label>
            <ChoiceGroup name="formatPelatihan" type="radio"
              options={["Tatap muka (offline)","Online (Zoom / Google Meet)","Hybrid — bisa keduanya","Tidak ada preferensi"]}
              checked={form.formatPelatihan} onChange={handleChoice} />
          </div>
        </div>
      </div>

      {/* ── F: Kumpul Rutin ── */}
      <div className="s-section">
        <div className="s-section-header">
          <div className="s-section-badge gold">F</div>
          <div><div className="s-section-title">Kumpul Rutin Bulanan</div><div className="s-section-desc">Kesediaan menjadi tuan rumah per bulan, Mei–Desember 2026</div></div>
        </div>
        <div className="s-body">
          <div className="s-q">
            <label className="s-q-label">Di bulan mana perpustakaan Anda bersedia menjadi tuan rumah? <span className="req">*</span></label>
            <p className="s-q-hint">Pilih semua bulan yang memungkinkan.</p>
            <div className="s-host-month-grid">
              {["Mei 2026","Juni 2026","Juli 2026","Agustus 2026","September 2026","Oktober 2026","November 2026","Desember 2026","Belum bisa menjadi tuan rumah tahun ini"].map((opt) => (
                <button key={opt} type="button"
                  className={`s-choice-item${form.tuanRumahBulan.includes(opt) ? " selected" : ""}`}
                  style={opt.includes("Belum") ? {gridColumn:"1/-1"} : {}}
                  onClick={() => {
                    const arr = form.tuanRumahBulan.includes(opt)
                      ? form.tuanRumahBulan.filter(v => v !== opt)
                      : [...form.tuanRumahBulan, opt];
                    setForm(p => ({...p, tuanRumahBulan: arr}));
                  }}>
                  <div className="s-choice-indicator sq" />
                  <span className="s-choice-text">{opt}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="s-q">
            <label className="s-q-label">Catatan terkait kesediaan menjadi tuan rumah</label>
            <input className="s-input" type="text" placeholder="Kapasitas ruang, syarat, atau info lainnya..."
              value={form.catatanKumpul} onChange={e => handleText("catatanKumpul", e.target.value)} />
          </div>
        </div>
      </div>

      {/* ── G: Usulan Umum ── */}
      <div className="s-section">
        <div className="s-section-header">
          <div className="s-section-badge navy-light">G</div>
          <div><div className="s-section-title">Usulan & Pesan Umum</div><div className="s-section-desc">Ruang bebas untuk harapan, ide, dan masukan</div></div>
        </div>
        <div className="s-body">
          <div className="s-q">
            <label className="s-q-label">Apa yang paling diharapkan dari asosiasi ke depan?</label>
            <textarea className="s-textarea" placeholder="Harapan, visi, atau tujuan yang ingin dicapai bersama..."
              value={form.harapan} onChange={e => handleText("harapan", e.target.value)} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Usulan program atau inisiatif</label>
            <textarea className="s-textarea" placeholder="Ide program baru, format kegiatan, atau inisiatif baru..."
              value={form.ideProgram} onChange={e => handleText("ideProgram", e.target.value)} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Ada hal lain yang ingin disampaikan?</label>
            <textarea className="s-textarea" placeholder="Saran, apresiasi, atau catatan bebas..."
              value={form.pesanLain} onChange={e => handleText("pesanLain", e.target.value)} />
          </div>
        </div>
      </div>

      <div className="s-submit-section">
        <button type="submit" className={`s-btn-submit${loading ? " loading" : ""}`}>
          {loading ? "Mengirim..." : <>Kirim Respons <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg></>}
        </button>
        <p className="s-submit-note">Data Anda akan digunakan untuk sinergi program asosiasi</p>
      </div>
    </form>
  );
}
