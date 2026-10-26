export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  const url = process.env.SUPABASE_URL;
  const api = process.env.SUPABASE_API;

  if (!url || !api) {
    return res.status(500).json({
      error: "Vercel の SUPABASE_URL / SUPABASE_API が設定されていません。"
    });
  }

  return res.status(200).json({ url, api });
}
