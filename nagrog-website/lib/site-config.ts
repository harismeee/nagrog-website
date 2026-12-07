// Pengaturan situs yang mudah diubah tanpa menyentuh komponen lain.
export const SITE = {
  name: 'Nagrog Corp',
  url: 'https://nagrog.com',
  contactEmail: 'harismwd@gmail.com',
  updated: '7 Desember 2026',
};

// Newsletter lewat Buttondown. Isi username setelah akun dibuat (buttondown.com/<username>).
// Selama kosong, formulir tidak tampil dan pengunjung melihat pemberitahuan singkat.
export const NEWSLETTER = {
  buttondownUsername: 'nagrog',
};

// Analytics tanpa cookie (Umami). Biarkan kosong untuk menonaktifkan.
// Isi websiteId dari dashboard Umami setelah situs didaftarkan, lalu deploy ulang.
export const ANALYTICS = {
  umamiWebsiteId: 'f1f07ab0-3e71-48e3-b71e-c06dbc9f62b9',
  umamiScriptUrl: 'https://cloud.umami.is/script.js',
};
