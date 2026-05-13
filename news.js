// news.js

const NEWS_API_KEY = "pub_79286d4925fd4c11b868a0f27f46fe3e";
const newsOutput = document.getElementById("news-output");

function updateDateTime() {
  const now = new Date();
  document.getElementById("datetime").textContent = now.toLocaleString("en-IN", {
    weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  });
}
setInterval(updateDateTime, 1000);
updateDateTime();

async function fetchGoldNews() {
  try {
    const res = await fetch(`https://newsdata.io/api/1/news?apikey=${NEWS_API_KEY}&q=gold&language=en`);
    const data = await res.json();
    if (!data.results) throw new Error("No news found.");

    let html = `<h2>📰 Latest Gold News</h2><ul>`;
    data.results.slice(0, 5).forEach(article => {
      const impact = guessImpact(article.title);
      html += `
        <li>
          <a href="${article.link}" target="_blank">${article.title}</a><br/>
          <small>${article.source_id} | ${new Date(article.pubDate).toLocaleDateString()}</small><br/>
          <strong>Predicted Impact:</strong> <span style="color:${impact.color}">${impact.text}</span>
        </li><br/>
      `;
    });
    html += "</ul>";
    newsOutput.innerHTML = html;
  } catch (err) {
    console.error("Error loading news:", err);
    newsOutput.innerHTML = "<p>Unable to fetch gold news right now.</p>";
  }
}

function guessImpact(title) {
  const lower = title.toLowerCase();
  if (lower.includes("increase") || lower.includes("up") || lower.includes("demand")) {
    return { text: "Price Likely to Rise", color: "green" };
  } else if (lower.includes("fall") || lower.includes("drop") || lower.includes("down")) {
    return { text: "Price Might Fall", color: "red" };
  } else {
    return { text: "Neutral / Unclear", color: "gray" };
  }
}

fetchGoldNews();
