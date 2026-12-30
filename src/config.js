const env = import.meta.env;

export const CONFIG = {
  apiUrl: (env.VITE_API_URL || '').trim(),
  eventName: 'SYAUQY XVII',
  eventTitle: 'Syahrul Qur’any',
  tema: '“Berlabuh dalam Cahaya Al-Qur’an: Menata Jiwa di Tengah Riuhnya Dunia, Menemukan Makna dalam Setiap Ayat-Nya”',
  periode: '28 Desember 2026 – 17 Januari 2027',
  tanggal: env.VITE_TANGGAL || 'Malang, 17 Januari 2027',
  penandatangan: env.VITE_PENANDATANGAN || 'Nama Ketua Panitia',
  jabatan: env.VITE_JABATAN || 'Ketua Pelaksana SYAUQY XVII',
  email: env.VITE_EMAIL || 'htq.uin.maliki.malang@gmail.com',
  instagram: [
    { nama: '@htquinmaliki', url: 'https://instagram.com/htquinmaliki' },
    { nama: '@ruangtumbuh_htq', url: 'https://instagram.com/ruangtumbuh_htq' },
  ],
};
