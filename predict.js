// predict.js

const GOLD_API_KEY = "goldapi-5rdrio1mmc2c1rhb-io";
const output = document.getElementById("prediction-output");

function updateDateTime() {
  const now = new Date();
  document.getElementById("datetime").textContent = now.toLocaleString("en-IN", {
    weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  });
}
setInterval(updateDateTime, 1000);
updateDateTime();

async function fetchTodayRate() {
  try {
    const res = await fetch("https://www.goldapi.io/api/XAU/INR", {
      headers: {
        "x-access-token": GOLD_API_KEY,
        "Content-Type": "application/json"
      }
    });
    const data = await res.json();
    return data.price;
  } catch (e) {
    console.error("API failed:", e);
    output.innerHTML = "<p>Unable to fetch prediction.</p>";
  }
}

async function predictGoldPrice() {
  const todayRate = await fetchTodayRate();
  if (!todayRate) return;

  const forecasts = [];
  for (let i = 1; i <= 4; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    const fluctuation = Math.random() * 200 - 100;
    const predicted = todayRate + fluctuation;
    forecasts.push({
      date: date.toDateString(),
      price: predicted.toFixed(2)
    });
  }

  const best = forecasts.reduce((a, b) => (+a.price < +b.price ? a : b));

  let html = `<h2>Next 4-Day Forecast (per ounce)</h2><ul>`;
  forecasts.forEach(day => {
    html += `<li><strong>${day.date}:</strong> ₹${day.price}</li>`;
  });
  html += `</ul><h3>💡 Best Day to Buy: <span style="color:green">${best.date}</span> at ₹${best.price}</h3>`;

  output.innerHTML = html;
}

predictGoldPrice();
