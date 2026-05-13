// graph.js

const GOLD_API_KEY = "goldapi-5rdrio1mmc2c1rhb-io";

function updateDateTime() {
  const now = new Date();
  document.getElementById("datetime").textContent = now.toLocaleString("en-IN", {
    weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  });
}
setInterval(updateDateTime, 1000);
updateDateTime();

async function fetchGoldRate() {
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
    console.error("Gold API error:", e);
    alert("Failed to load chart data.");
  }
}

function generateFakeData(todayPrice) {
  const labels = [];
  const values = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    labels.push(date.toLocaleDateString());

    const fluctuation = Math.random() * 200 - 100;
    const fake = todayPrice + fluctuation;
    values.push((fake / 31.1035).toFixed(2)); // Convert to per gram
  }

  return { labels, values };
}

async function drawChart() {
  const todayPrice = await fetchGoldRate();
  if (!todayPrice) return;

  const { labels, values } = generateFakeData(todayPrice);
  const ctx = document.getElementById("goldChart").getContext("2d");

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Gold Price (INR per gram)',
        data: values,
        borderColor: '#ff6f00',
        backgroundColor: 'rgba(255, 111, 0, 0.2)',
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointHoverRadius: 6,
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true },
        tooltip: { mode: 'index', intersect: false }
      },
      scales: {
        y: { beginAtZero: false }
      }
    }
  });
}

drawChart();
