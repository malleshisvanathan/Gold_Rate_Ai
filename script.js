function updateDateTime() {
  const now = new Date();
  const options = {
    weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  };
  document.getElementById("datetime").textContent = now.toLocaleString("en-IN", options);
}
setInterval(updateDateTime, 1000);
updateDateTime();

function navigateTo(section) {
  window.location.href = section + ".html";
}
