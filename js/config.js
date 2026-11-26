// js/config.js
// Semua pengaturan toko + koneksi Supabase ada di sini.

const CONFIG = {
  // --- Supabase ---
  SUPABASE_URL: 'https://ybzwdemdqbsgoxskqukw.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InliendkZW1kcWJzZ294c2txdWt3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA3Nzg5NjYsImV4cCI6MjEwNjM1NDk2Nn0.c0qW_G0rBp3gD8hXCRPY_Ep4KhBhhUYSpCxPRLZSPII',
  BUCKET_FOTO: 'produk',

    MIDTRANS: {
    CLIENT_KEY: 'SB-Mid-client-xxxx',
    SNAP_URL: 'https://app.sandbox.midtrans.com/snap/snap.js',
    TOKEN_ENDPOINT: 'https://ybzwdemdqbsgoxskqukw.supabase.co/functions/v1/midtrans-token'
  },

  // --- Profil toko ---
  TOKO: {
    nama: 'The Bites & Bliss Cookies',
    tagline: 'Soft cookies dan scoopable cookies dengan isian, dipanggang segar.',
    alamat: 'Medan, Sumatera Utara · IG @thebites_bliss',
    wa: '6281262553605',
    instagram: 'thebites_bliss'
  }
};