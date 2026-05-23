"use client";

import React, { useCallback, useState } from "react";
import { ChoiceGroup, MonthGrid } from "./SensusShared";
import { SHEET_URL_KOMUNITAS } from "@/lib/constants";

type KomunitasState = {
  // A
  namaKomunitas: string; namaWakil: string; kontakWa: string; domisili: string;
  fokusKomunitas: string[]; usiaKomunitas: string;
  // B
  eventMei: string; eventJuni: string; eventJuli: string; eventAgustus: string;
  eventSeptember: string; eventOktober: string; eventNovember: string; eventDesember: string;
  eventBelumPasti: string; terbukaKolaborasi: string;
  bentukKolaborasi: string; kontribusiJejaring: string[];
  // C
  pendapatFestival: string; partisipasiFestival: string[]; catatanFestival: string;
  pendapatWebsite: string; fiturWebsite: string[]; catatanWebsite: string;
  // D
  topikDiskusi: string[]; topikLain: string;
  // E
  perluKumpulRutin: string; periodeKumpul: string;
  // F
  harapan: string; ideProgram: string; pesanLain: string;
};

const INIT: KomunitasState = {
  namaKomunitas:"", namaWakil:"", kontakWa:"", domisili:"", fokusKomunitas:[], usiaKomunitas:"",
  eventMei:"", eventJuni:"", eventJuli:"", eventAgustus:"",
  eventSeptember:"", eventOktober:"", eventNovember:"", eventDesember:"",
  eventBelumPasti:"", terbukaKolaborasi:"", bentukKolaborasi:"", kontribusiJejaring:[],
  pendapatFestival:"", partisipasiFestival:[], catatanFestival:"",
  pendapatWebsite:"", fiturWebsite:[], catatanWebsite:"",
  topikDiskusi:[], topikLain:"",
  perluKumpulRutin:"", periodeKumpul:"",
  harapan:"", ideProgram:"", pesanLain:"",
};

interface Props { onSuccess: (msg: string) => void; }

export default function SensusKomunitasForm({ onSuccess }: Props) {
  const [form, setForm]       = useState<KomunitasState>(INIT);
  const [errors, setErrors]   = useState<Partial<Record<keyof KomunitasState, string>>>({});
  const [loading, setLoading] = useState(false);

  const handleText   = (name: string, value: string)             => setForm(p => ({ ...p, [name]: value }));
  const handleChoice = (name: string, value: string | string[])  => setForm(p => ({ ...p, [name]: value }));

  const validate = () => {
    const e: Partial<Record<keyof KomunitasState, string>> = {};
    if (!form.namaKomunitas.trim()) e.namaKomunitas = "Wajib diisi";
    if (!form.namaWakil.trim())    e.namaWakil     = "Wajib diisi";
    if (!form.kontakWa.trim())     e.kontakWa      = "Wajib diisi";
    if (!form.pendapatFestival)    e.pendapatFestival = "Pilih salah satu";
    if (!form.pendapatWebsite)     e.pendapatWebsite  = "Pilih salah satu";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await fetch(SHEET_URL_KOMUNITAS, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      setForm(INIT);
      onSuccess("Respons dari komunitas Anda telah berhasil dicatat. Terima kasih sudah menjadi bagian dari jejaring literasi Bandung!");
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

      {/* ── A: Identitas Komunitas ── */}
      <div className="s-section">
        <div className="s-section-header">
          <div className="s-section-badge navy-light">A</div>
          <div><div className="s-section-title">Identitas Komunitas</div><div className="s-section-desc">Data dasar komunitas literasi Anda</div></div>
        </div>
        <div className="s-body">
          <div className="s-q">
            <label className="s-q-label">Nama komunitas <span className="req">*</span></label>
            <input className="s-input" type="text" placeholder="Contoh: Komunitas Buku Bandung Selatan"
              value={form.namaKomunitas} onChange={e => handleText("namaKomunitas", e.target.value)} />
            {errors.namaKomunitas && <span className="s-field-error">{errors.namaKomunitas}</span>}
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
            <label className="s-q-label">Domisili / area kegiatan komunitas</label>
            <input className="s-input" type="text" placeholder="Kelurahan, kecamatan, atau kota"
              value={form.domisili} onChange={e => handleText("domisili", e.target.value)} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Fokus utama komunitas Anda</label>
            <ChoiceGroup name="fokusKomunitas" type="checkbox" square grid
              options={["Klub baca / diskusi buku","Menulis kreatif / sastra","Literasi anak & remaja","Puisi & pertunjukan kata","Komik, zine & desain","Literasi digital & media","Riset & kajian budaya","Lainnya"]}
              checked={form.fokusKomunitas} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Sudah berapa lama komunitas ini aktif?</label>
            <ChoiceGroup name="usiaKomunitas" type="radio"
              options={["Kurang dari 1 tahun","1–3 tahun","3–5 tahun","Lebih dari 5 tahun"]}
              checked={form.usiaKomunitas} onChange={handleChoice} />
          </div>
        </div>
      </div>

      {/* ── B: Kegiatan & Kolaborasi ── */}
      <div className="s-section">
        <div className="s-section-header">
          <div className="s-section-badge navy-light">B</div>
          <div><div className="s-section-title">Kegiatan & Kolaborasi</div><div className="s-section-desc">Agenda komunitas dan kesediaan bersinergi</div></div>
        </div>
        <div className="s-body">
          <div className="s-q">
            <label className="s-q-label">Rencana kegiatan komunitas per bulan <span className="req">*</span></label>
            <p className="s-q-hint">Isi nama/jenis kegiatan. Kosongkan jika belum ada rencana.</p>
            <MonthGrid values={monthValues} onChange={handleText} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Rencana kegiatan yang belum pasti waktunya</label>
            <textarea className="s-textarea" placeholder="Nama/jenis kegiatan yang direncanakan tapi belum tahu jadwalnya..."
              value={form.eventBelumPasti} onChange={e => handleText("eventBelumPasti", e.target.value)} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Keterbukaan terhadap kolaborasi dengan perpustakaan independen</label>
            <ChoiceGroup name="terbukaKolaborasi" type="radio"
              options={["Sangat terbuka — kami aktif mencari kolaborasi","Terbuka — tergantung jenis kegiatannya","Masih perlu dibicarakan internal","Belum memungkinkan saat ini"]}
              checked={form.terbukaKolaborasi} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Bentuk kolaborasi yang paling ideal</label>
            <textarea className="s-textarea" placeholder="Contoh: penyelenggaraan acara bersama, berbagi informasi event, ko-kurasi program..."
              value={form.bentukKolaborasi} onChange={e => handleText("bentukKolaborasi", e.target.value)} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Apa yang paling bisa diberikan komunitas Anda ke dalam jejaring literasi?</label>
            <ChoiceGroup name="kontribusiJejaring" type="checkbox" square grid
              options={["Jaringan / komunitas pembaca","Konten & kurasi bacaan","Keahlian fasilitasi diskusi","Keahlian seni / pertunjukan","Jaringan sponsor / mitra","Kemampuan desain / visual","Keahlian digital / media","Energi & semangat sukarelawan"]}
              checked={form.kontribusiJejaring} onChange={handleChoice} />
          </div>
        </div>
      </div>

      {/* ── C: Wacana Bersama ── */}
      <div className="s-section">
        <div className="s-section-header">
          <div className="s-section-badge gold">C</div>
          <div><div className="s-section-title">Wacana Bersama</div><div className="s-section-desc">Dua inisiatif untuk ekosistem literasi Bandung</div></div>
        </div>

        <div className="s-wacana-card">
          <div className="s-wacana-inner">
            <div className="s-wacana-tag">✦ Wacana 1</div>
            <div className="s-wacana-title"><em>Festival Literasi</em> Bandung</div>
            <div className="s-wacana-desc">Festival literasi skala kota, direncanakan sekitar September–Oktober 2026.</div>
          </div>
        </div>
        <div className="s-body" style={{marginBottom:"1rem"}}>
          <div className="s-q">
            <label className="s-q-label">Pendapat komunitas Anda tentang Festival Literasi Bandung <span className="req">*</span></label>
            {errors.pendapatFestival && <span className="s-field-error">{errors.pendapatFestival}</span>}
            <ChoiceGroup name="pendapatFestival" type="radio"
              options={["Sangat mendukung — ini sangat dibutuhkan","Mendukung — tapi perlu perencanaan yang matang","Netral — masih perlu diskusi","Kurang setuju — terlalu ambisius","Tidak setuju"]}
              checked={form.pendapatFestival} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Bentuk partisipasi yang bisa diberikan komunitas Anda</label>
            <ChoiceGroup name="partisipasiFestival" type="checkbox" square grid
              options={["Penyelenggaraan sesi diskusi / talk","Penampilan / pertunjukan kata","Workshop / kelas tematik","Booth pameran / publikasi","Penyediaan relawan panitia","Promosi lewat jaringan komunitas","Kurasi konten / program","Penggalangan sponsor / mitra"]}
              checked={form.partisipasiFestival} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Catatan atau saran terkait festival</label>
            <textarea className="s-textarea" placeholder="Masukan, kekhawatiran, atau usulan..."
              value={form.catatanFestival} onChange={e => handleText("catatanFestival", e.target.value)} />
          </div>
        </div>

        <div className="s-wacana-card" style={{marginTop:"1rem"}}>
          <div className="s-wacana-inner">
            <div className="s-wacana-tag">✦ Wacana 2</div>
            <div className="s-wacana-title"><em>Website Literasi</em> Bandung</div>
            <div className="s-wacana-desc">Portal digital bersama untuk ekosistem literasi Bandung.</div>
          </div>
        </div>
        <div className="s-body" style={{marginTop:"1rem"}}>
          <div className="s-q">
            <label className="s-q-label">Pendapat komunitas Anda tentang Website Literasi Bandung <span className="req">*</span></label>
            {errors.pendapatWebsite && <span className="s-field-error">{errors.pendapatWebsite}</span>}
            <ChoiceGroup name="pendapatWebsite" type="radio"
              options={["Sangat mendukung — sudah lama dibutuhkan","Mendukung — dengan pengelolaan yang jelas","Netral — perlu diskusi lebih lanjut","Kurang setuju saat ini"]}
              checked={form.pendapatWebsite} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Fitur website yang paling penting ada</label>
            <ChoiceGroup name="fiturWebsite" type="checkbox" square grid
              options={["Direktori komunitas literasi","Kalender event literasi","Berita & artikel literasi","Profil penulis & pegiat lokal","Forum diskusi online","Publikasi indie / zine","Rekomendasi bacaan","Info donasi & dukungan komunitas"]}
              checked={form.fiturWebsite} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Catatan atau saran terkait website</label>
            <textarea className="s-textarea" placeholder="Masukan, fitur lain, atau kekhawatiran..."
              value={form.catatanWebsite} onChange={e => handleText("catatanWebsite", e.target.value)} />
          </div>
        </div>
      </div>

      {/* ── D: Topik Diskusi ── */}
      <div className="s-section">
        <div className="s-section-header">
          <div className="s-section-badge navy-light">D</div>
          <div><div className="s-section-title">Topik Diskusi Bersama</div><div className="s-section-desc">Kebutuhan konten untuk forum jejaring literasi</div></div>
        </div>
        <div className="s-body">
          <div className="s-q">
            <label className="s-q-label">Topik diskusi yang paling dibutuhkan komunitas Anda <span className="req">*</span></label>
            <p className="s-q-hint">Pilih semua yang relevan</p>
            <ChoiceGroup name="topikDiskusi" type="checkbox" square grid
              options={["Pengembangan program literasi","Pendanaan & fundraising komunitas","Promosi & media sosial","Manajemen relawan","Kolaborasi lintas komunitas","Penerbitan independen","Keberlanjutan komunitas","Isu literasi & kebijakan kota"]}
              checked={form.topikDiskusi} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Usulan topik diskusi lain</label>
            <input className="s-input" type="text" placeholder="Topik yang belum tercantum..."
              value={form.topikLain} onChange={e => handleText("topikLain", e.target.value)} />
          </div>
        </div>
      </div>

      {/* ── E: Kumpul Rutin ── */}
      <div className="s-section">
        <div className="s-section-header">
          <div className="s-section-badge navy-light">E</div>
          <div><div className="s-section-title">Kumpul Rutin Jejaring</div><div className="s-section-desc">Kebutuhan pertemuan rutin antar komunitas dan perpustakaan</div></div>
        </div>
        <div className="s-body">
          <div className="s-q">
            <label className="s-q-label">Apakah komunitas literasi perlu dilibatkan dalam kumpul rutin bersama perpustakaan?</label>
            <ChoiceGroup name="perluKumpulRutin" type="radio"
              options={["Ya, sangat perlu — penting untuk sinergi","Perlu, tapi tidak harus setiap bulan","Cukup untuk event atau agenda tertentu saja","Belum yakin, perlu dibicarakan dulu","Tidak terlalu perlu"]}
              checked={form.perluKumpulRutin} onChange={handleChoice} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Jika ada kumpul rutin, periode yang paling ideal</label>
            <ChoiceGroup name="periodeKumpul" type="radio"
              options={["Setiap bulan","Dua bulan sekali","Tiga bulan sekali (per kuartal)","Hanya saat ada agenda besar","Fleksibel sesuai kebutuhan"]}
              checked={form.periodeKumpul} onChange={handleChoice} />
          </div>
        </div>
      </div>

      {/* ── F: Usulan Umum ── */}
      <div className="s-section">
        <div className="s-section-header">
          <div className="s-section-badge navy-light">F</div>
          <div><div className="s-section-title">Usulan & Pesan Umum</div><div className="s-section-desc">Ruang bebas untuk harapan, ide, dan masukan</div></div>
        </div>
        <div className="s-body">
          <div className="s-q">
            <label className="s-q-label">Apa harapan komunitas Anda dari jejaring literasi Bandung ini?</label>
            <textarea className="s-textarea" placeholder="Harapan, visi, atau tujuan yang ingin dicapai bersama..."
              value={form.harapan} onChange={e => handleText("harapan", e.target.value)} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Usulan program atau inisiatif bersama</label>
            <textarea className="s-textarea" placeholder="Ide kolaborasi, format acara, atau program lintas komunitas..."
              value={form.ideProgram} onChange={e => handleText("ideProgram", e.target.value)} />
          </div>
          <div className="s-q">
            <label className="s-q-label">Ada hal lain yang ingin disampaikan?</label>
            <textarea className="s-textarea" placeholder="Saran, pertanyaan, atau catatan bebas..."
              value={form.pesanLain} onChange={e => handleText("pesanLain", e.target.value)} />
          </div>
        </div>
      </div>

      <div className="s-submit-section">
        <button type="submit" className={`s-btn-submit${loading ? " loading" : ""}`}>
          {loading ? "Mengirim..." : <>Kirim Respons <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg></>}
        </button>
        <p className="s-submit-note">Data Anda akan digunakan untuk sinergi program jejaring literasi</p>
      </div>
    </form>
  );
}
