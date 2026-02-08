const API_KEY = "948b24eeeea134eb223c523377478480";

const newsContainer = document.querySelector(".news-roll");

async function loadLiveNews() {
  try {
    const res = await fetch(
      `https://gnews.io/api/v4/top-headlines?country=in&lang=en&max=8&apikey=${API_KEY}`
    );

    const data = await res.json();

    newsContainer.innerHTML = "";

    data.articles.forEach(article => {
      const p = document.createElement("p");
      p.textContent = "📰 " + article.title;
      newsContainer.appendChild(p);
    });

  } catch (err) {
    newsContainer.innerHTML = "<p>⚠️ Unable to load live news</p>";
    console.error(err);
  }
}

loadLiveNews();
setInterval(loadLiveNews, 300000); // 5 min refresh
