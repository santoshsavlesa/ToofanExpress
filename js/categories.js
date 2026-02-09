const API_KEY = "a46313e24ab6b038935bdff584cc5ad8";

const newsBox = document.getElementById("categoryNews");
const title = document.getElementById("categoryTitle");

const queries = {
  health: "health",
  finance: "finance",
  gold: "gold price",
  tech: "technology"
};

async function loadCategory(cat) {
  title.textContent = `${cat.charAt(0).toUpperCase() + cat.slice(1)} News`;

  newsBox.innerHTML = `<div class="row g-4"></div>`;
  const grid = newsBox.querySelector(".row");

  try {
    const res = await fetch(
      `https://gnews.io/api/v4/search?q=${queries[cat]}&lang=en&country=in&max=9&apikey=${API_KEY}`
    );
    const data = await res.json();

    data.articles.forEach(article => {
      const col = document.createElement("div");
      col.className = "col-sm-6 col-lg-4";

      col.innerHTML = `
        <div class="news-card">
          <img src="${article.image || 'https://via.placeholder.com/400x250'}" alt="news">
          <div class="news-card-body">
            <a href="${article.url}" target="_blank" class="news-card-title">
              ${article.title}
            </a>
          </div>
        </div>
      `;

      grid.appendChild(col);
    });

  } catch (err) {
    newsBox.innerHTML = "<p>⚠️ Failed to load news</p>";
    console.error(err);
  }
}

/* Button Handling */
document.querySelectorAll(".cat-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    loadCategory(btn.dataset.cat);
  });
});

/* Default Load */
loadCategory("health");
