export default async function handler(req, res) {
  const { path = '' } = req.query;
  const cleanPath = String(path).replace(/[^a-z0-9\-\/]/gi, '');
const targetUrl = 'https://salonicup.gr/' + cleanPath;
  try {
    const response = await fetch(targetUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
    });
    const html = await response.text();
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');
    res.status(200).send(html);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch salonicup.gr' });
  }
}
