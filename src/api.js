

export default async function handler(req, res) {
  const sheetUrl = "https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/export?format=csv";
  const response = await fetch(sheetUrl);
  const csv = await response.text();

  // Simple CSV parser
  const rows = csv.split("\n").map(row => row.split(","));
  res.status(200).json({ rows });
}
