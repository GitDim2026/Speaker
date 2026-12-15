export default async function handler(req, res) {
  var s = String.fromCharCode(47);
  const { date = '', league = '' } = req.query;
  const base = 'https:' + s + s + 'salonicup.vercel.app' + s;
  const targetUrl = league
    ? base + 'standings?league=' + encodeURIComponent(league)
    : base + '?date=' + encodeURIComponent(date);
  try {
    const response = await fetch(targetUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
    });
    const html = await response.text();
    res.setHeader('Cache-Control', 's-maxage=120, stale-while-revalidate');
    res.status(200).send(html);
  } catch (err) {
    res.status(500).json({ error: 'Failed' });
  }
}
