
async function getPrice() {
  const symbol = document.getElementById("symbol").value.toLowerCase().trim();

  const card = document.getElementById("result-card");
  const nameEl = document.getElementById("stock-name");
  const priceEl = document.getElementById("stock-price");
  const updatedEl = document.getElementById("last-updated");
  const errorEl = document.getElementById("error");

  errorEl.textContent = "";
  card.style.display = "none";

  if (!symbol) {
    errorEl.textContent = "Please enter a crypto id.";
    return;
  }

  try {
    const res = await fetch(
      `https://api.coingecko.com/api/v3/simple/price?ids=${symbol}&vs_currencies=usd&include_last_updated_at=true`
    );

    const data = await res.json();

    if (!data[symbol]) {
      errorEl.textContent = "No data found. Try bitcoin, ethereum, solana...";
      return;
    }

    const price = data[symbol].usd;
    const time = new Date(data[symbol].last_updated_at * 1000).toLocaleString();

    nameEl.textContent = symbol.toUpperCase();
    priceEl.textContent = `Price: $${price}`;
    updatedEl.textContent = `Last Updated: ${time}`;

    card.style.display = "block";
  } catch (err) {
    errorEl.textContent = "Error fetching data. Check internet connection.";
  }
}