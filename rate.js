const GOLD_API_KEY = "goldapi-5rdrio1mmc2c1rhb-io";
const rateOutput = document.getElementById("rate-output");

function updateDateTime() {
  const now = new Date();
  document.getElementById("datetime").textContent = now.toLocaleString("en-IN", {
    weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  });
}
setInterval(updateDateTime, 1000);
updateDateTime();

async function fetchGoldRateINR() {
  try {
    const response = await fetch("https://www.goldapi.io/api/XAU/INR", {
      headers: {
        "x-access-token": GOLD_API_KEY,
        "Content-Type": "application/json"
      }
    });
    const data = await response.json();
    return data.price;
  } catch (err) {
    console.error("Failed to fetch gold rate:", err);
    rateOutput.innerHTML = `<p>Failed to load data.</p>`;
  }
}

function generateFakeHistory(todayRate) {
  const history = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    history.push({
      date: date.toISOString().split('T')[0],
      perGram: (todayRate / 31.1035).toFixed(2),
      eightGram: ((todayRate / 31.1035) * 8).toFixed(2)
    });
    todayRate += Math.random() * 200 - 100;
  }
  return history;
}

async function showRates() {
  const todayRate = await fetchGoldRateINR();
  const history = generateFakeHistory(todayRate);
  let html = '<h2>Last 7 Days Gold Rate</h2>';
  html += '<table><tr><th>Date</th><th>Per Gram (INR)</th><th>8 Gram (INR)</th></tr>';
  history.forEach(row => {
    html += `<tr><td>${row.date}</td><td>₹${row.perGram}</td><td>₹${row.eightGram}</td></tr>`;
  });
  html += '</table>';
  rateOutput.innerHTML = html;
}

showRates();
