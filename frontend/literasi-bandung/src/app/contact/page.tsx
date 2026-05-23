"use client";

import { useState, useCallback, FormEvent, ChangeEvent } from "react";
import Link from "next/link";
import type { ContactFormData, ContactFormErrors } from "@/types";
import { SHEET_URL_CONTACT } from "@/lib/constants";
import "@/styles/contact.css";

/** Subject options for the contact form. */
const SUBJECTS = [
  "Pertanyaan Umum",
  "Laporan Data Tempat",
  "Saran & Masukan",
  "Kerjasama",
  "Lainnya",
];

const INITIAL_FORM: ContactFormData = { name: "", email: "", subject: "", message: "" };

function validateForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (!data.name.trim())               errors.name    = "Nama lengkap wajib diisi.";
  else if (data.name.trim().length < 2) errors.name   = "Nama terlalu pendek (min. 2 karakter).";
  if (!data.email.trim())               errors.email  = "Alamat email wajib diisi.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Format email tidak valid.";
  if (!data.subject)                    errors.subject = "Pilih topik pesan.";
  if (!data.message.trim())             errors.message = "Pesan wajib diisi.";
  else if (data.message.trim().length < 20)
    errors.message = `Pesan terlalu pendek (${data.message.trim().length}/20 karakter).`;
  return errors;
}

export default function ContactPage() {
  // ── Contact form state ──────────────────────────────────
  const [form,    setForm]    = useState<ContactFormData>(INITIAL_FORM);
  const [errors,  setErrors]  = useState<ContactFormErrors>({});
  const [shake,   setShake]   = useState(false);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setForm(prev => ({ ...prev, [name]: value }));
      setErrors(prev => ({ ...prev, [name]: undefined }));
    },
    []
  );

  const handleSubmit = useCallback(async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fieldErrors = validateForm(form);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      setShake(true);
      setTimeout(() => setShake(false), 600);
      return;
    }
    setLoading(true);
    try {
      await fetch(SHEET_URL_CONTACT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      setSuccess(true);
      setForm(INITIAL_FORM);
    } catch {
      alert("Gagal mengirim pesan. Silakan coba lagi nanti.");
    } finally {
      setLoading(false);
    }
  }, [form]);

  const handleReset = useCallback(() => { setSuccess(false); setErrors({}); }, []);

  return (
    <main className="contact-page">
      {/* ── Hero ── */}
      <section className="contact-hero">
        <div className="contact-hero__bg" aria-hidden="true" />
        <div className="section-wrapper contact-hero__content">
          <nav className="about-breadcrumb" aria-label="Breadcrumb">
            <Link href="/" className="about-breadcrumb__link">Beranda</Link>
            <span className="about-breadcrumb__sep" aria-hidden="true">›</span>
            <span className="about-breadcrumb__current">Hubungi Kami</span>
          </nav>
          <h1 className="contact-hero__title">Hubungi Kami</h1>
          <p className="contact-hero__subtitle">
            Ada pertanyaan, saran, atau ingin bergabung dengan jejaring literasi Bandung?
            Kami senang mendengar dari Anda.
          </p>
        </div>
      </section>

      {/* ── Contact Section ── */}
      <section className="contact-section">
        <div className="section-wrapper contact-layout">
            {/* Info cards */}
            <aside className="contact-info">
              <div className="contact-info-card">
                <span className="contact-info-card__icon" aria-hidden="true">📍</span>
                <div>
                  <h3 className="contact-info-card__title">Lokasi</h3>
                  <p className="contact-info-card__text">Kota Bandung, Jawa Barat</p>
                </div>
              </div>
              <div className="contact-info-card">
                <span className="contact-info-card__icon" aria-hidden="true">📧</span>
                <div>
                  <h3 className="contact-info-card__title">Email</h3>
                  <p className="contact-info-card__text">literasibandung@gmail.com</p>
                </div>
              </div>
              <div className="contact-info-card">
                <span className="contact-info-card__icon" aria-hidden="true">📱</span>
                <div>
                  <h3 className="contact-info-card__title">WhatsApp (Adit)</h3>
                  <p className="contact-info-card__text">085741852615</p>
                </div>
              </div>
              <div className="contact-info-card">
                <span className="contact-info-card__icon" aria-hidden="true">⏰</span>
                <div>
                  <h3 className="contact-info-card__title">Waktu Respons</h3>
                  <p className="contact-info-card__text">1–2 hari kerja</p>
                </div>
              </div>
            </aside>

            {/* Contact form */}
            <div className="contact-form-wrap">
              {success ? (
                <div className="contact-success">
                  <div className="contact-success__icon" aria-hidden="true">
                    <svg viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle className="contact-success__circle" cx="26" cy="26" r="24" stroke="currentColor" strokeWidth="3" />
                      <path className="contact-success__check" d="M14 26l9 9 15-15" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="50" strokeDashoffset="50" />
                    </svg>
                  </div>
                  <h2 className="contact-success__title">Pesan Terkirim! 🎉</h2>
                  <p className="contact-success__text">Terima kasih sudah menghubungi kami. Tim kami akan membalas dalam 1–2 hari kerja.</p>
                  <button className="btn btn-outline" onClick={handleReset}>Kirim Pesan Lain</button>
                </div>
              ) : (
                <form className={`contact-form ${shake ? "contact-form--shake" : ""}`} onSubmit={handleSubmit} noValidate aria-label="Formulir kontak">
                  <h2 className="contact-form__title">Kirim Pesan</h2>
                  {/* Name */}
                  <div className={`form-field ${errors.name ? "form-field--error" : ""}`}>
                    <label htmlFor="contact-name" className="form-label">Nama Lengkap <span className="form-required" aria-hidden="true">*</span></label>
                    <input id="contact-name" type="text" name="name" value={form.name} onChange={handleChange} className="form-input" placeholder="Nama Anda" autoComplete="name" aria-required="true" aria-describedby={errors.name ? "name-error" : undefined} />
                    {errors.name && <span id="name-error" className="form-error" role="alert">{errors.name}</span>}
                  </div>
                  {/* Email */}
                  <div className={`form-field ${errors.email ? "form-field--error" : ""}`}>
                    <label htmlFor="contact-email" className="form-label">Alamat Email <span className="form-required" aria-hidden="true">*</span></label>
                    <input id="contact-email" type="email" name="email" value={form.email} onChange={handleChange} className="form-input" placeholder="email@anda.com" autoComplete="email" aria-required="true" aria-describedby={errors.email ? "email-error" : undefined} />
                    {errors.email && <span id="email-error" className="form-error" role="alert">{errors.email}</span>}
                  </div>
                  {/* Subject */}
                  <div className={`form-field ${errors.subject ? "form-field--error" : ""}`}>
                    <label htmlFor="contact-subject" className="form-label">Topik <span className="form-required" aria-hidden="true">*</span></label>
                    <select id="contact-subject" name="subject" value={form.subject} onChange={handleChange} className="form-input form-select" aria-required="true" aria-describedby={errors.subject ? "subject-error" : undefined}>
                      <option value="">Pilih topik pesan</option>
                      {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {errors.subject && <span id="subject-error" className="form-error" role="alert">{errors.subject}</span>}
                  </div>
                  {/* Message */}
                  <div className={`form-field ${errors.message ? "form-field--error" : ""}`}>
                    <label htmlFor="contact-message" className="form-label">
                      Pesan <span className="form-required" aria-hidden="true">*</span>
                      <span className="form-char-count">{form.message.length} karakter</span>
                    </label>
                    <textarea id="contact-message" name="message" value={form.message} onChange={handleChange} className="form-input form-textarea" placeholder="Tulis pesan Anda di sini (min. 20 karakter)..." rows={5} aria-required="true" aria-describedby={errors.message ? "message-error" : undefined} />
                    {errors.message && <span id="message-error" className="form-error" role="alert">{errors.message}</span>}
                  </div>
                  {/* Submit */}
                  <button type="submit" className={`btn btn-primary contact-submit ${loading ? "contact-submit--loading" : ""}`} disabled={loading}>
                    {loading ? (<><span className="contact-submit__spinner" aria-hidden="true" />Mengirim...</>) : "Kirim Pesan →"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="section-wrapper landing-footer__inner">
          <span>© 2025 Literasi Bandung</span>
          <span>Dibuat dengan ❤️ untuk Warga Bandung</span>
        </div>
      </footer>
    </main>
  );
}
