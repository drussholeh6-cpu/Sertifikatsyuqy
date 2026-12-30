const PARAMETER_DITERUSKAN = ['q', 'action', 'id', 'nama'];

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ ok: false, error: 'Metode tidak didukung.' });
  }

  const endpoint = process.env.VITE_API_URL;
  if (!endpoint) {
    return res.status(500).json({ ok: false, error: 'URL Apps Script belum dikonfigurasi.' });
  }

  let url;
  try {
    url = new URL(endpoint);
    if (url.protocol !== 'https:') throw new Error('Endpoint harus menggunakan HTTPS.');
  } catch (error) {
    console.error('URL Apps Script tidak valid:', error);
    return res.status(500).json({ ok: false, error: 'URL Apps Script tidak valid.' });
  }

  const requestUrl = new URL(req.url, 'https://vercel.local');
  for (const key of PARAMETER_DITERUSKAN) {
    const value = requestUrl.searchParams.get(key);
    if (value !== null) url.searchParams.set(key, value);
  }

  try {
    const response = await fetch(url, { headers: { Accept: 'application/json' } });
    const body = await response.text();
    let data;
    try {
      data = JSON.parse(body);
    } catch (error) {
      console.error('Apps Script tidak mengirim JSON:', error);
      return res.status(502).json({ ok: false, error: 'Apps Script mengirim respons yang tidak valid.' });
    }

    return res.status(response.ok ? 200 : 502).json(data);
  } catch (error) {
    console.error('Gagal menghubungi Apps Script:', error);
    return res.status(502).json({ ok: false, error: 'Gagal menghubungi server sertifikat.' });
  }
}
