// Sertifikat contoh (mode demo), bertema banner SYAUQY XVII
import { CONFIG } from '../config.js';

const asset = (f) => import.meta.env.BASE_URL + f;

const loadImg = (src) =>
  new Promise((ok) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = () => ok(null);
    i.src = src;
  });

function fit(ctx, text, maxW, font, size) {
  ctx.font = `${size}px ${font}`;
  while (ctx.measureText(text).width > maxW && size > 40) {
    size -= 2;
    ctx.font = `${size}px ${font}`;
  }
  return size;
}

export async function buatSertifikat(p) {
  const cv = document.createElement('canvas');
  cv.width = 1754;
  cv.height = 1240;
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height, cx = W / 2;

  await Promise.all([
    document.fonts.load("90px 'Great Vibes'"),
    document.fonts.load("900 90px 'Playfair Display'"),
    document.fonts.load('600 30px Poppins'),
  ]).catch(() => {});
  const [htq, syauqy, judul, kiri, kanan, kubah] = await Promise.all(
    ['logo-htq', 'logo-syauqy', 'judul-syauqy', 'hias-kiri', 'hias-kanan', 'kubah'].map((f) => loadImg(asset(`${f}.png`)))
  );

  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#d5e8f7');
  g.addColorStop(0.5, '#ffffff');
  g.addColorStop(1, '#cfe6f5');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // gambar dengan lebar tertentu
  const gambar = (im, x, y, w) => {
    if (im) ctx.drawImage(im, x, y, w, (im.height * w) / im.width);
  };
  gambar(kiri, 0, 0, 430);
  gambar(kanan, W - 430, 0, 430);
  gambar(kubah, 0, H - 300, 320);
  ctx.strokeStyle = '#c8982c';
  ctx.lineWidth = 5;
  ctx.strokeRect(24, 24, W - 48, H - 48);

  const tulis = (text, x, y, font, color = '#1e344b') => {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  };
  gambar(htq, cx - 100, 55, 90);
  gambar(syauqy, cx + 10, 55, 90);
  ctx.textAlign = 'center';
  tulis('HAI’AH TAHFIZH AL-QUR’AN', cx, 182, '600 28px Poppins,Arial');
  tulis('UIN MAULANA MALIK IBRAHIM MALANG', cx, 215, '400 22px Poppins,Arial');
  tulis('SERTIFIKAT', cx, 340, "900 100px 'Playfair Display',serif");
  tulis('Diberikan kepada', cx, 395, '500 28px Poppins,Arial');

  const sz = fit(ctx, p.nama, W - 460, "'Great Vibes',cursive", 130);
  tulis(p.nama, cx, 525, `${sz}px 'Great Vibes',cursive`);
  ctx.strokeStyle = '#c8982c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx - 420, 555);
  ctx.lineTo(cx + 420, 555);
  ctx.stroke();

  tulis(`sebagai ${p.kategori || 'Peserta'} dalam kegiatan`, cx, 610, '500 28px Poppins,Arial');
  gambar(judul, cx - 370, 640, 740);
  tulis('“Berlabuh dalam Cahaya Al-Qur’an: Menata Jiwa di Tengah Riuhnya Dunia,', cx, 905, '600 25px Poppins,Arial');
  tulis('Menemukan Makna dalam Setiap Ayat-Nya”', cx, 942, '600 25px Poppins,Arial');

  const sx = W - 390;
  tulis(CONFIG.tanggal, sx, 1005, '400 25px Poppins,Arial');
  tulis(CONFIG.penandatangan, sx, 1110, '600 29px Poppins,Arial');
  ctx.strokeStyle = '#1e344b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(sx - 200, 1126);
  ctx.lineTo(sx + 200, 1126);
  ctx.stroke();
  tulis(CONFIG.jabatan, sx, 1164, '400 23px Poppins,Arial');

  return new Promise((ok, gagal) =>
    cv.toBlob((b) => (b ? ok(b) : gagal(new Error('Gagal membuat sertifikat.'))), 'image/png')
  );
}
