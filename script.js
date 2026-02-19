const stocks = [
    { symbol: 'AAPL', price: 185.92, change: 2.34, sector: 'tech' },
    { symbol: 'MSFT', price: 378.91, change: 1.12, sector: 'tech' },
    { symbol: 'JPM', price: 168.25, change: -0.45, sector: 'finance' },
    { symbol: 'BAC', price: 33.45, change: 0.25, sector: 'finance' },
    { symbol: 'JNJ', price: 157.89, change: -0.67, sector: 'healthcare' }
];

let watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
let currentFilter = 'all';

function renderStocks() {
    const grid = document.getElementById('stocksGrid');

    const filtered = currentFilter === 'all'
        ? stocks
        : stocks.filter(s => s.sector === currentFilter);

    grid.innerHTML = filtered.map(stock => {
        const changeClass = stock.change >= 0 ? 'positive' : 'negative';
        return `
            <div class="stock-card">
                <div class="stock-symbol">${stock.symbol}</div>
                <div class="stock-price">$${stock.price.toFixed(2)}</div>
                <div class="${changeClass}">
                    ${stock.change >= 0 ? '+' : ''}${stock.change.toFixed(2)}%
                </div>
            </div>
        `;
    }).join('');
}

function filterStocks(sector, event) {
    currentFilter = sector;
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    renderStocks();
}

function updateTime() {
    const now = new Date();
    document.getElementById('currentTime').textContent =
        now.toLocaleTimeString();
}

function addToWatchlist() {
    const symbol = prompt("Enter stock symbol:");
    if (!symbol) return;

    if (!watchlist.includes(symbol.toUpperCase())) {
        watchlist.push(symbol.toUpperCase());
        localStorage.setItem('watchlist', JSON.stringify(watchlist));
        alert("Added to watchlist!");
    } else {
        alert("Already added.");
    }
}

setInterval(updateTime, 1000);
renderStocks();
updateTime();
