const NEWS_CONTAINER = document.getElementById("liveNews");

async function fetchLiveNews() {
  try {
    const res = await fetch(
      `https://gnews.io/api/v4/top-headlines?country=in&lang=en&max=10&apikey=${GNEWS_API_KEY}`
    );
    const data = await res.json();

    NEWS_CONTAINER.innerHTML = "";

    data.articles.forEach(article => {
      NEWS_CONTAINER.innerHTML += `
        <div class="news-item">
          <img src="${article.image || 'https://via.placeholder.com/90x60'}" class="news-thumb">
          <a href="${article.url}" target="_blank">${article.title}</a>
        </div>
      `;
    });

  } catch {
    NEWS_CONTAINER.innerHTML = "<p>⚠️ Failed to load live news</p>";
  }
}

fetchLiveNews();
setInterval(fetchLiveNews, 300000);
