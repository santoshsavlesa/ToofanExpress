export default async function handler(req, res) {
    const API_KEY = process.env.GNEWS_API_KEY;
  
    if (!API_KEY) {
      return res.status(500).json({ error: "API key missing" });
    }
  
    const { type = "top", q = "" } = req.query;
  
    let url = "";
  
    if (type === "search") {
      url = `https://gnews.io/api/v4/search?q=${encodeURIComponent(q)}&lang=en&country=in&max=9&apikey=${API_KEY}`;
    } else {
      url = `https://gnews.io/api/v4/top-headlines?lang=en&country=in&max=10&apikey=${API_KEY}`;
    }
  
    try {
      const response = await fetch(url);
      const data = await response.json();
      res.status(200).json(data);
    } catch (err) {
      res.status(500).json({ error: "Failed to fetch news" });
    }
  }
  