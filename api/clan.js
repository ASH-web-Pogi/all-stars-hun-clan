export default async function handler(req, res) {
  const apiKey = process.env.COC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "Missing COC_API_KEY" });
  }

  const clanTag = encodeURIComponent("#8V92YGQ2");
  const response = await fetch(`https://api.clashofclans.com/v1/clans/${clanTag}`, {
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Accept: "application/json"
    }
  });

  const data = await response.json();
  return res.status(response.status).json(data);
}
