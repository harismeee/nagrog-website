// Pengaturan situs yang mudah diubah tanpa menyentuh komponen lain.
export const SITE = {
  name: 'Nagrog Corp',
  url: 'https://nagrog.com',
  contactEmail: 'harismwd@gmail.com',
  updated: '6 Desember 2026',
};

// Analytics tanpa cookie (Umami). Biarkan kosong untuk menonaktifkan.
// Isi websiteId dari dashboard Umami setelah situs didaftarkan, lalu deploy ulang.
export const ANALYTICS = {
  umamiWebsiteId: '',
  umamiScriptUrl: 'https://cloud.umami.is/script.js',
};
