const API_KEY = "a46313e24ab6b038935bdff584cc5ad8";
const NEWS_CONTAINER = document.getElementById("liveNews");

async function fetchLiveNews() {
  try {
    const response = await fetch(
      `https://gnews.io/api/v4/top-headlines?lang=en&country=in&max=12&apikey=${API_KEY}`
    );

    const data = await response.json();

    if (!data.articles) {
      NEWS_CONTAINER.innerHTML = "<p>No news available</p>";
      return;
    }

    NEWS_CONTAINER.innerHTML = "";

    data.articles.forEach(article => {
      const item = document.createElement("div");
      item.className = "news-item";

      const img = document.createElement("img");
      img.className = "news-thumb";
      img.src = article.image || "https://via.placeholder.com/90x60";
      img.alt = "news";

      const title = document.createElement("a");
      title.className = "news-title";
      title.href = article.url;
      title.target = "_blank";
      title.textContent = article.title;

      item.appendChild(img);
      item.appendChild(title);

      NEWS_CONTAINER.appendChild(item);
    });

  } catch (err) {
    NEWS_CONTAINER.innerHTML = "<p>⚠️ Failed to load news</p>";
    console.error(err);
  }
}

fetchLiveNews();

// refresh every 5 minutes
setInterval(fetchLiveNews, 300000);
